// Cafards à Villeneuve-le-Roi (94290), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94077) et dossier maquettes/outils/derat-blocs/dossiers/villeneuve-le-roi.txt (extraits Wikipédia).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94077', 'Villeneuve-le-Roi')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Du plateau de l’aéroport aux berges de la Seine, Villeneuve-le-Roi est d’abord une ville de maisons : sous-sols, caves du Haut-Pays, vides sanitaires des lotissements. Ici, il faut penser au gros cafard noir des canalisations comme au petit cafard blond des cuisines. Une photo suffit pour savoir lequel vous héberge ; le traitement vise ensuite son abri exact.',
  societe: {
    titre: 'Société de désinsectisation à Villeneuve-le-Roi (94290) : des cafards de pavillon plus que de tour',
    paras: [
      'D’après Wikipédia, Villeneuve-le-Roi s’étire **à flanc de coteau**, du plateau où se trouve l’**aéroport d’Orly**, à l’ouest, jusqu’à la **Seine**, en contrebas à l’est. La commune compte **21 000 habitants** sur **8,44 km²** (Insee) et se distingue de ses voisines par un **fort taux de logements pavillonnaires**. Pour qui cherche des blattes, ce paysage compte : une maison a un sous-sol, une chaudière, un cellier, des évacuations qui plongent vers le réseau, des recoins qu’un appartement n’a pas.',
      'Deux insectes se partagent donc les maisons villeneuvoises. Le plus petit, la **blatte germanique**, ne quitte guère les pièces chauffées : cuisine, buanderie, salle de bains, en pavillon comme dans les copropriétés récentes du bas de la ville. La **blatte orientale**, grosse et sombre, préfère le **frais humide** des caves, des regards et des siphons. Avant le moindre produit, notre **société de désinsectisation** établit laquelle des deux vous avez : l’une se combat dans la cuisine, l’autre au sous-sol.',
      'Nos techniciens partent de **Saint-Maurice** et rejoignent Villeneuve-le-Roi tous les jours, soirs et week-ends compris. Dans la commune, nous intervenons aussi pour d’autres nuisibles : [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi), [punaises de lit à Villeneuve-le-Roi](/punaises-de-lit/villeneuve-le-roi), [fourmis à Villeneuve-le-Roi](/fourmis/villeneuve-le-roi), [puces à Villeneuve-le-Roi](/puces/villeneuve-le-roi) et [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '2 490 hab/km²', texte: 'environ, à Villeneuve-le-Roi (21 000 habitants sur 8,44 km²) : une densité de ville de maisons, où chaque logement a ses propres caves, siphons et sous-sols à surveiller.', source: GEO },
    { valeur: '102 hectares', texte: 'pour le lotissement du parc de la Faisanderie, entrepris dès 1898 d’après Wikipédia : la ville s’est bâtie très tôt en lotissements de maisons, et se distingue encore aujourd’hui par son fort taux de pavillons.', source: wiki('Villeneuve-le-Roi', 'Faisanderie, Haut-Pays, pavillons') },
    { valeur: '18 à 29 mm', texte: 'pour une blatte orientale adulte, presque noire et brillante, incapable de voler : l’occupante des caves et des conduites, celle qui surprend au bas d’un escalier de sous-sol.', source: WIKI_ORIENTALE },
    { valeur: '15 °C', texte: 'en dessous de ce seuil, les jeunes blattes germaniques ne parviennent plus à l’âge adulte (université Rutgers). Une cave fraîche ne leur convient pas ; une cuisine chauffée, si, toute l’année.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Villeneuve-le-Roi : ce qui change d’un secteur à l’autre',
    intro: 'Entre les lotissements de la **Faisanderie**, les **darses** et la promenade au bord de l’eau, le **bas de la ville** reconstruit, le **centre** autour du kiosque et les vieilles maisons du **Haut-Pays**, les cachettes changent. Voici ce que le technicien inspecte en premier dans chacun de ces coins de la ville.',
    zones: [
      {
        nom: 'La Faisanderie et les rues de pavillons',
        texte: 'Le lotissement du **parc de la Faisanderie**, lancé à la fin du XIXe siècle pour attirer des Parisiens, a donné le ton : des rues de maisons avec jardin. Dans ces pavillons, les blattes ne viennent presque jamais du voisin d’à côté. Elles s’installent dans la **chaufferie**, derrière la machine à laver du sous-sol, ou remontent par un **siphon de sol** resté sec. Nous inspectons la maison de bas en haut, en commençant par ce qui est sous le niveau de la rue.',
        photo: photoVille('villeneuve-le-roi', 'pavillons-voie-ferree-vue-aerienne.jpg', 'Vue aérienne des toits de tuiles des pavillons de Villeneuve-le-Roi le long des voies ferrées', 'Les **toits de tuiles** des pavillons : dans une maison, la cave et la chaufferie sont les premiers endroits où chercher les cafards.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_de_Villeneuve_le_Roi_IMG_9995.JPG'),
      },
      {
        nom: 'Les bords de Seine et les darses',
        texte: 'Au pied du coteau, la commune longe la **Seine** sur une longue promenade, et garde les **anciennes darses** des chantiers fluviaux, redevenues sauvages selon Wikipédia. Si votre sous-sol est humide, ce qui n’a rien de rare près de l’eau, sachez que l’humidité est exactement ce que recherche la **blatte orientale** : nous vérifions alors les regards, les évacuations de cave et les **soupiraux** avant de traiter les pièces habitées.',
        photo: photoVille('villeneuve-le-roi', 'darse.jpg', 'L’ancienne darse de Villeneuve-le-Roi, plan d’eau bordé d’arbres', 'L’**ancienne darse** : au bord du fleuve, l’humidité des sous-sols profite au gros cafard sombre, qui remonte par les évacuations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Darse_Villeneuve_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le bas de la ville et ses copropriétés',
        texte: 'D’après Wikipédia, le bas de la ville a fait l’objet d’un grand projet urbain : **pavillons, copropriétés, crèche et résidence pour seniors** y sont sortis de terre entre 2008 et 2012, près de la **cité Paul-Bert**, elle-même en rénovation. Ici, on retrouve un problème d’immeuble : des cuisines reliées par des **gaines communes**. Le traitement d’un logement se double, si besoin, d’un signalement au syndic pour la colonne entière.',
        photo: photoVille('villeneuve-le-roi', 'pont.jpg', 'Le pont de Villeneuve-le-Roi sur la Seine', 'Le **pont** qui relie la ville à Villeneuve-Saint-Georges : dans les copropriétés récentes du bas de la ville, les blattes empruntent les gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Villeneuve_Roi_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le centre, le kiosque et les commerces',
        texte: 'Au centre-ville, la **place Amédée-Soupault** et son **kiosque Art nouveau** sont le symbole de la commune. Wikipédia recense dans la ville plusieurs restaurants, boulangeries, enseignes de restauration rapide et supermarchés. Une cuisine professionnelle tourne chaud et humide tous les jours ; une réserve reçoit des cartons de livraison chaque matin. Nos passages se calent **avant l’ouverture ou après la fermeture** ; chaque visite est notée au registre, attestation à l’appui en cas de contrôle.',
        photo: photoVille('villeneuve-le-roi', 'kiosque-place-amedee-soupault.jpg', 'Le kiosque Art nouveau de la place Amédée-Soupault à Villeneuve-le-Roi', 'Le **kiosque** de la place Amédée-Soupault : boulangeries et snacks alentour ont besoin de visites programmées contre les blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Place_Am%C3%A9d%C3%A9e_Soupault_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_4.jpg'),
      },
      {
        nom: 'Le Haut-Pays, l’ancien village',
        texte: 'Le **Haut-Pays** garde, selon Wikipédia, bon nombre de maisons du village agricole qu’était autrefois Villeneuve-le-Roi, autour de l’église Saint-Pierre-Saint-Paul. Dans une maison ancienne, nous demandons s’il y a une **cave**, si les canalisations ont été remaniées et si les passages de tuyaux sont bien rebouchés. Une cave humide est le terrain idéal de la blatte orientale, qui peut vivre longtemps au sous-sol sans que personne ne la voie à l’étage.',
        photo: photoVille('villeneuve-le-roi', 'lavoir-haut-pays.jpg', 'Le lavoir du Haut-Pays à Villeneuve-le-Roi, toiture de tuiles sur poteaux de bois et bassin de pierre', 'Le **lavoir du Haut-Pays** : sous les vieilles maisons du village, les caves peuvent héberger la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Haut_Pays_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Villeneuve-le-Roi ? 4 photos pour le reconnaître',
    intro: 'Dans une maison du Haut-Pays ou de la Faisanderie, la question se pose plus qu’ailleurs : petit cafard de cuisine ou gros cafard de cave ? La réponse décide de l’endroit où nous traitons. Mettez votre insecte à côté de ces quatre images ; en cas de doute, une photo par WhatsApp tranche.',
    items: [
      {
        nom: 'La blatte germanique, le petit cafard des pièces chauffées',
        texte: 'Longue de **13 à 16 mm**, de teinte blonde à brun clair, on la repère à ses **deux traits sombres** parallèles derrière la tête. Hors des bâtiments chauffés, elle ne tient pas : arrière du réfrigérateur, moteur du lave-vaisselle, chaudière, dessous d’évier. À Villeneuve-le-Roi, nous la trouvons dans les cuisines des maisons comme des appartements, et dans les commerces de bouche.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux traits sombres, la plus courante dans les cuisines villeneuvoises.' },
      },
      {
        nom: 'La blatte orientale, le gros cafard noir du sous-sol',
        texte: 'Nettement plus grosse (**18 à 29 mm**), brun-noir et brillante, elle avance sans hâte et **reste au sol**, faute de voler. Son domaine : **caves**, **égouts**, **conduites**. Un siphon asséché ou un jour autour d’un tuyau lui ouvre la maison ; dans les pavillons d’ici, on la rencontre dans la buanderie ou le cellier.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : adultes sombres et brillants, jeunes plus rougeâtres. Elles vivent sous le niveau de la rue.' },
      },
      {
        nom: 'L’oothèque, la capsule des œufs',
        texte: 'Brune, allongée comme un grain de riz gonflé. Celle de la blatte germanique, longue d’**environ 6 mm**, abrite **une trentaine d’œufs**, et la mère la transporte jusqu’à peu avant l’éclosion, au bout d’un mois environ. L’orientale abandonne la sienne (**12 à 18 œufs**) à proximité de quoi manger, par exemple dans un recoin de cave. Voir le détail : [reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'Une mère **blatte germanique** transporte son **oothèque**, pleine d’une trentaine d’œufs.' },
      },
      {
        nom: 'Les jeunes, que l’on prend facilement pour autre chose',
        texte: 'À l’éclosion, une jeune blatte germanique ne dépasse pas **3 mm** environ ; elle est **foncée**, **dépourvue d’ailes**, et passe facilement pour une fourmi ou une punaise. Si vous voyez des petits de tailles différentes, la colonie se reproduit chez vous depuis plusieurs semaines : c’est le moment de faire appel à un professionnel ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique**, foncées et sans ailes : le signe d’une colonie qui se reproduit.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-le-Roi au quotidien : caves, chaudières, Seine et cartons',
    paras: [
      'Une maison peut réunir deux climats. Un **sous-sol non chauffé** reste frais l’hiver, d’autant que Météo-France range la commune dans une zone à **hiver froid**, selon Wikipédia. La blatte germanique s’y développe mal : sous **15 °C**, ses jeunes n’arrivent plus à l’âge adulte (université Rutgers). Elle se replie donc vers la **chaufferie**, la buanderie ou la cuisine. La blatte orientale supporte bien mieux la fraîcheur, ce qui explique qu’on la trouve encore dans la cave en plein mois de janvier.',
      'Les **canalisations** sont le point faible des pavillons anciens. Une salle d’eau du sous-sol qui ne sert qu’aux invités, un lavabo de garage, une bonde de sol jamais arrosée : l’eau du siphon s’évapore, et le passage vers le réseau s’ouvre. Verser un verre d’eau, une fois par semaine, dans ces évacuations oubliées est le geste de prévention le plus simple à Villeneuve-le-Roi ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'Les maisons se vendent, se rénovent, se vident : successions, travaux, déménagements. Les blattes germaniques voyagent dans les **cartons**, les meubles de cuisine démontés et l’**électroménager d’occasion**. Avant de descendre au sous-sol un congélateur récupéré, inspectez la grille du moteur à la lampe. Et ne stockez pas les cartons vides dans la cave : ils gardent l’humidité et servent d’abri.',
      'Enfin, la ville vit avec ses grands axes, la gare et la proximité de l’aéroport, et ses commerces sont livrés tous les jours. Les cafards ne s’accrochent pas aux vêtements comme les punaises de lit ; ils arrivent avec la **marchandise** et les **emballages**. Pour un restaurant ou une boulangerie, ouvrir les colis hors de la cuisine et jeter les cartons aussitôt limite nettement les entrées.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Villeneuve-le-Roi (94290) : comment nous procédons',
    etapes: [
      { t: 'Identifier sur photo', x: 'Sur une simple photo (l’insecte, ses crottes ou une oothèque), nous distinguons **blatte germanique** et **blatte orientale** et fixons le prix à distance : **dès 120 € TTC** pour un T1 ou un T2, devis gratuit pour une maison ([nos prix](/tarifs/cafards)).' },
      { t: 'Descendre d’abord', x: 'Dans un pavillon, l’inspection part du bas : cave, chaufferie, buanderie, siphons de sol, regards, passages de tuyaux. Puis la cuisine et la salle de bains, à la lampe et au miroir, derrière l’électroménager et dans les charnières des meubles. En copropriété, nous regardons aussi la gaine technique et le local à déchets.' },
      { t: 'Traiter au bon endroit', x: 'Gel appât professionnel en points discrets sur les trajets des blattes ; pour une infestation marquée ou une cave colonisée par la blatte orientale, application localisée d’un insecticide professionnel, faite par un technicien **Certibiocide**. La **vapeur sèche** complète le traitement dans les joints et autour des plaques, sans produit.' },
      { t: 'Revenir et garantir', x: 'Des œufs à l’abri dans leur capsule peuvent éclore après notre départ : la visite de contrôle prévue au devis sert à finir le travail sur cette nouvelle génération. Vous repartez avec une **garantie d’un an** et une attestation, à présenter au propriétaire, au syndic ou à un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Villeneuve-le-Roi (94290) : cinq exemples types',
    cas: [
      { t: 'Le gros cafard noir au pied de l’escalier de cave', x: 'Lent, luisant, plus de 2 cm : c’est une **blatte orientale**. Nous cherchons son point de départ au sous-sol, à commencer par le **regard** et l’évacuation de cave. Le traitement porte sur la cave et les pièces humides ; nous vous montrons ensuite quels siphons remettre en eau et quels jours autour des tuyaux reboucher ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Les petits cafards blonds derrière la chaudière', x: 'Une chaudière murale dans la cuisine ou la buanderie offre chaleur et abri. La blatte germanique s’y installe en colonie, et sort la nuit vers l’évier. Nous posons le gel autour de la chaudière, de l’arrière des meubles et de l’électroménager, sans toucher à l’appareil lui-même.' },
      { t: 'L’appartement neuf du bas de la ville', x: 'Neuf ne veut pas dire protégé : **gaines** et fourreaux de tuyaux font communiquer les logements. Votre appartement est traité, les points d’entrée relevés, et un constat écrit vous permet d’alerter le syndic pour que les logements voisins soient vérifiés.' },
      { t: 'La boulangerie ou le snack du centre', x: 'Fours, plonge, chambre froide : une cuisine professionnelle ne refroidit jamais vraiment. Nous passons quand la boutique est fermée et tenons le registre des interventions. Un texte européen de 2004 sur l’hygiène alimentaire oblige les exploitants à tenir des procédures écrites de lutte contre les nuisibles ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La maison achetée ou louée avec ses cafards', x: 'Les blattes apparaissent dans les jours qui suivent l’emménagement : elles étaient là avant vous. Locataire, photographiez-les, datez les clichés et prévenez le bailleur par courrier : la loi l’oblige à louer un logement débarrassé de ces insectes. Le document que nous remettons après le passage renforce votre dossier ([cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Villeneuve-le-Roi : propriétaire, locataire ou syndic, qui règle la facture ?',
    paras: [
      'Si vous êtes propriétaire de votre maison, la réponse est simple : le traitement est pour vous. La question se pose surtout pour les pavillons et appartements **loués**. Le bailleur, lui, doit fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites** (loi de 1989, article 6) : des blattes présentes à l’entrée dans les lieux, ou repérées dans les premières semaines, sont en principe à sa charge.',
      'Apparues après plusieurs mois et cantonnées à votre logement, elles sont en général à la charge de l’occupant. Dans une **copropriété** du bas de la ville, si les blattes touchent plusieurs appartements ou les parties communes (gaines, local à déchets, caves), le **syndic** ou le bailleur doit lancer un traitement global ; pour les parties communes, la dépense entre dans les **charges récupérables** sur les locataires (service-public.fr).',
      'Pour un pavillon loué, un point mérite attention : la cave et le sous-sol font partie du logement. Si la blatte orientale y vit depuis des années, l’infestation est antérieure au bail. Datez vos photos, gardez une copie de vos courriers, et demandez-nous une attestation qui précise les pièces traitées et l’espèce identifiée ([qui paie les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards à Villeneuve-le-Roi ?', a: 'Un T1 ou un T2 se traite **dès 120 € TTC**. Maison avec sous-sol, commerce ou colonie ancienne : devis gratuit, chiffré sur photo ou au téléphone, donc connu avant que nous venions ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'J’habite un pavillon : pourquoi ai-je des cafards alors que je n’ai pas de voisins collés ?', a: 'Parce que dans une maison, les blattes viennent rarement du voisin. Elles arrivent par les **canalisations** (blatte orientale) ou avec des **cartons et appareils** (blatte germanique), puis s’installent au chaud dans la cuisine, la chaufferie ou la buanderie. Le traitement se fait donc chez vous, sans dépendre d’une action collective.' },
    { q: 'Je vis dans le Haut-Pays, dans une maison ancienne avec cave : que dois-je surveiller ?', a: 'La cave et tout ce qui la relie au réseau : regard, évacuation de sol, passage de tuyaux dans le mur. Si des canalisations ont été modifiées au fil du temps, regardez s’il reste des jours mal rebouchés. C’est une entrée classique de la **blatte orientale**, qui remonte ensuite vers la salle d’eau ou la cuisine.' },
    { q: 'Les maisons près de la Seine ont-elles plus de cafards ?', a: 'Elles n’ont pas plus de blattes germaniques, qui dépendent du chauffage et de la nourriture dans la maison. En revanche, un sous-sol humide convient mieux à la **blatte orientale**. Près des darses et de la promenade, nous vérifions donc en priorité les soupiraux, les regards et les évacuations de cave.' },
    { q: 'Les gros cafards noirs dans ma cave montent-ils dans les étages ?', a: 'Oui, la blatte orientale finit par explorer le rez-de-chaussée, surtout la nuit, et se montre dans la buanderie, les toilettes ou la cuisine. Elle reste toutefois attachée aux endroits frais et humides. Traiter uniquement la cuisine ne suffit pas : il faut agir sur la cave et ses accès au réseau.' },
    { q: 'J’ai acheté un appartement neuf dans le bas de la ville et des cafards y circulent déjà : d’où viennent-ils ?', a: 'Un immeuble récent a des **gaines techniques** qui relient les logements, et les blattes s’y déplacent d’un appartement à l’autre. Elles peuvent aussi arriver avec un déménagement. Nous traitons votre logement et notons les passages ; si plusieurs copropriétaires sont touchés, le syndic doit organiser un traitement d’ensemble.' },
    { q: 'Traitez-vous les commerces autour de la place Amédée-Soupault ?', a: 'Oui, qu’il s’agisse d’un restaurant, d’une boulangerie, d’un snack ou d’une épicerie. Les visites ont lieu boutique fermée ; plan de lutte, registre et **attestation** sont tenus à jour pour les inspections. La fréquence du suivi dépend de l’activité et de l’historique du local.' },
    { q: 'Ma chaudière est dans la cuisine et des cafards sortent de derrière : que faire ?', a: 'N’ouvrez pas l’appareil et ne pulvérisez rien dessus. La chaleur de la chaudière attire la blatte germanique, qui niche dans le coffrage, derrière les meubles voisins et sous l’évier. Nous traitons ces zones au gel et vous conseillons sur les jours à reboucher autour des tuyaux qui traversent le mur.' },
    { q: 'Un cafard est sorti du siphon de la douche du sous-sol : est-ce grave ?', a: 'C’est un signe classique de **siphon sec** : l’eau s’est évaporée et la blatte orientale est remontée du réseau. Remettez de l’eau dans toutes les évacuations peu utilisées, chaque semaine, et envoyez-nous une photo de l’insecte. S’il y en a plusieurs, la cave mérite une inspection.' },
    { q: 'Les cafards disparaissent-ils l’hiver dans une maison ?', a: 'Non, du moins pas dans les pièces où il fait bon. Le seuil de 15 °C sous lequel les jeunes blattes germaniques cessent de grandir (université Rutgers) n’est jamais atteint dans une cuisine ou une buanderie chauffée. La blatte germanique continue donc de se reproduire tout l’hiver. La blatte orientale, elle, résiste mieux au froid de la cave.' },
    { q: 'Intervenez-vous en urgence à Villeneuve-le-Roi le soir ou le week-end ?', a: 'Oui, tous les jours de la semaine, en soirée comme le samedi et le dimanche, sans majoration. Une **urgence** typique : une cuisine de restaurant avant un contrôle, ou des cafards qui sortent en plein jour dans un logement avec un bébé. Appelez ou envoyez une photo, nous vous proposons un créneau.' },
    { q: 'Doit-on quitter la maison le temps de l’intervention ?', a: 'Pour un traitement au gel, vous pouvez rester : les gouttes sont déposées là où personne ne les touche. Après une pulvérisation, laissez les pièces concernées vides pendant quelques heures, puis ouvrez les fenêtres en rentrant. Le délai exact dépend du produit ; signalez-nous enfants, femme enceinte ou animaux.' },
    { q: 'Quand verrai-je moins de cafards ?', a: 'Selon l’université de Californie, il faut **une semaine au moins** pour qu’un gel appât fasse nettement baisser le nombre de blattes. D’ici là, elles sortent encore quelques jours, mangent le gel et meurent à l’abri. Jugez le résultat sur deux à trois semaines, et prévenez-nous si rien ne bouge.' },
    { q: 'J’ai vidé un aérosol anti-cafards avant d’appeler : est-ce gênant ?', a: 'Un peu. L’aérosol chasse les blattes au fond des cloisons et les fait fuir vers d’autres pièces ; ses résidus rendent aussi le gel moins attirant. Dites-le au technicien, qui adaptera l’emplacement des appâts ([fumigène et bombe anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Quels effets les cafards ont-ils sur la santé ?', a: 'En passant des égouts ou des poubelles à la table, ils salissent la nourriture et les surfaces. Crottes et mues renferment des **allergènes** qui peuvent aggraver l’asthme, notamment chez l’enfant. Une cuisine infestée se traite donc sans attendre que la colonie grossisse.' },
    { q: 'Existe-t-il une solution sans produit chimique ?', a: 'Pour partie, oui : la **vapeur sèche** ébouillante insectes et capsules d’œufs dans les joints de carrelage, autour des plaques et dans tout recoin que la buse atteint. Elle ne remplace pas un gel quand la colonie est cachée dans un coffrage ou une cave : nous vous le disons clairement au moment du devis.' },
    { q: 'Quelle garantie après votre passage ?', a: 'Douze mois, pour les pièces traitées. En cas de retour des blattes, le technicien repasse, vérifie et traite à nouveau, à condition que les conseils remis aient été suivis : nourriture fermée, siphons en eau, pas de bombe sur le gel. Une **attestation** détaille l’intervention.' },
    { q: 'Les remèdes de grand-mère suffisent-ils contre les cafards ?', a: 'Bicarbonate, acide borique ou huiles : ils touchent quelques adultes, lentement, et jamais les œufs abrités dans l’oothèque. Ils peuvent servir à surveiller, pas à venir à bout d’une colonie installée dans une chaufferie ou une cave ([remèdes maison : ce qui marche](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Intervenez-vous dans les communes voisines de Villeneuve-le-Roi ?', a: 'Oui : à [Orly](/cafards/orly), [Ablon-sur-Seine](/cafards/ablon-sur-seine), [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges) de l’autre côté du pont, et [Athis-Mons](/cafards/athis-mons) côté Essonne ; nous couvrons aussi l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un prix pour mes cafards à Villeneuve-le-Roi ?', a: 'Le plus rapide : une photo par WhatsApp, ou un appel au **07 68 07 72 19**. Précisez s’il s’agit d’une maison avec sous-sol, d’un appartement ou d’un commerce, et où vous voyez les cafards. L’espèce est identifiée et le chiffrage vous parvient par écrit, gratuitement, sans engagement de votre part.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villeneuve-le-Roi', 'coteau, Seine, pavillons, Faisanderie, Haut-Pays, darses, bas de la ville, climat'),
    RUTGERS_1322,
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
      titre: 'Traitement des cafards à Villeneuve-le-Roi (94290) : ce qu’il faut retenir',
      points: [
        '**Combien** : 120 € TTC minimum pour un T1 ou un T2 ; maison ou commerce, devis offert ([nos prix](/tarifs/cafards)).',
        '**Ville de pavillons** : la blatte orientale des caves y est aussi présente que la blatte germanique des cuisines.',
        '**Inspection du bas vers le haut** : sous-sol, chaufferie, siphons, regards, puis cuisine et salle de bains.',
        '**Méthodes** : gel appât en priorité, insecticide localisé pour une cave ou une forte infestation, **vapeur sèche** sans produit.',
        '**Siphons en eau** : la prévention la plus simple dans une maison avec des évacuations peu utilisées.',
        '**Après le passage** : un an de garantie et une attestation écrite.',
        '**Disponibilité** : tous les jours, y compris en soirée, sans supplément le week-end.',
      ],
    },
    barometre: 'Taille des espèces, nombre d’œufs, seuil de 15 °C, délai d’action du gel : nos chiffres viennent d’universités et de textes officiels. Pour aller plus loin : notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) et la page de service [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Des photos de chantiers figurent plus bas. Doute sur l’identité de la bestiole ? Voyez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) et [le petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    methodes: {
      titre: 'Cave, cuisine ou commerce : quel traitement des cafards à Villeneuve-le-Roi ?',
      intro: 'On ne traite pas une cave du Haut-Pays comme la cuisine d’un appartement neuf ou la plonge d’un snack. Le technicien choisit la méthode selon l’espèce, l’endroit et les personnes présentes, et vous explique ce choix.',
      items: [
        { t: 'Le gel appât', x: 'Des points de gel déposés là où passent les blattes : gonds de placards, dessous d’évier, abords de la chaudière. L’insecte s’en nourrit, retourne à son abri et y meurt, transmettant le produit au reste du groupe. Pour l’université de Californie, l’appât donne de meilleurs résultats que la pulvérisation ([pourquoi le gel du commerce déçoit](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation localisée', x: 'Quand la colonie est importante, ou quand la blatte orientale occupe la cave, un technicien **Certibiocide** applique un insecticide professionnel à action durable dans les fentes, au bas des murs du sous-sol et autour des regards. Rien n’est projeté là où l’on prépare à manger.' },
        { t: 'La vapeur sèche', x: 'Un jet brûlant et presque sec qui tue adultes et capsules d’œufs dans les joints, sous les plaques et le long des plinthes. Utile dans une cuisine où vous préférez réduire les produits.' },
        { t: 'Le rebouchage des accès', x: 'Dans une maison, l’essentiel se joue aux entrées : passages de tuyaux dans les murs de cave, bondes, regards mal ajustés. Nous les signalons, et les traitons si c’est prévu au devis.' },
        { t: 'Les fausses bonnes idées', x: 'Fumigènes et bombes poussent les blattes dans les cloisons et la cave, et gâtent les appâts. Le problème change de pièce sans disparaître.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Villeneuve-le-Roi',
      items: [
        { t: 'Le prix avant le déplacement', x: '120 € TTC au minimum pour un T1 ou un T2 ; pour une maison, chiffrage gratuit à partir d’une photo.' },
        { t: 'Des habitués des maisons', x: 'Sous-sols, chaufferies, caves anciennes : notre exterminateur sait où la blatte orientale se cache dans un pavillon.' },
        { t: 'L’espèce avant le produit', x: 'Germanique ou orientale, l’identification fixe l’endroit à traiter et la méthode.' },
        { t: 'Des techniciens certifiés', x: 'Formés et certifiés Certibiocide, ils emploient des produits homologués et les placent loin des mains d’enfants et des animaux.' },
        { t: 'Un document qui sert', x: 'Attestation avec pièces traitées et espèce identifiée, utile face à un propriétaire ou un syndic.' },
        { t: 'Proches de la vallée de la Seine', x: 'Depuis Saint-Maurice, nous rejoignons Villeneuve-le-Roi facilement, y compris pour un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villeneuve-le-Roi : quoi faire, quoi éviter',
      faire: [
        'Verser de l’**eau dans chaque siphon** du garage, du cellier et des pièces fermées.',
        'Ranger farine, sucre, céréales et croquettes dans des **boîtes hermétiques**.',
        'Ne laisser **aucune vaisselle** ni miette la nuit, essuyer l’évier.',
        'Sortir les **cartons** de la cave et de la cuisine.',
        'Garder une **photo** d’un insecte ou d’une capsule pour chiffrer.',
      ],
      eviter: [
        'Tout **aérosol** ou **fumigène**, qui fait migrer les insectes.',
        'Lessiver le dessous de l’évier et les plinthes **la veille** du traitement.',
        'Démonter ou nettoyer l’intérieur de la **chaudière** vous-même.',
        'Déplacer un **appareil infesté** de la cuisine vers le sous-sol.',
        'Compter sur le **froid de l’hiver** : les pièces chauffées restent accueillantes.',
      ],
      note: 'Pour une blatte vue dans une pièce inattendue, lisez aussi [un cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'À Villeneuve-le-Roi, trois choses font le prix : la taille du logement (sous-sol et cave compris), l’espèce en cause et le degré d’infestation. Vous le recevez avant que le technicien se déplace.',
    garantie: {
      titre: 'Cafards revenus après traitement à Villeneuve-le-Roi : notre garantie',
      paras: [
        'Si des blattes réapparaissent, nous cherchons la cause avant de retraiter. Dans un pavillon, nous vérifions s’il y a une **évacuation restée sèche**, une cave non traitée ou un appareil rapporté après le passage ; en copropriété, une **gaine** partagée avec un logement voisin infesté.',
        'Douze mois durant, un retour des blattes dans les pièces couvertes déclenche une nouvelle visite et un nouveau traitement. Quand la source est dans les parties communes, le compte rendu écrit sert d’appui pour obtenir du syndic une action sur tout l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et copropriétés de Villeneuve-le-Roi : un suivi contre les cafards',
      intro: 'Restaurants, boulangeries, restauration rapide et supermarchés de la commune manipulent des denrées tous les jours : le règlement européen sur l’hygiène alimentaire les oblige à des procédures contre les nuisibles.',
      items: [
        { t: 'Restauration et snacks', x: 'Cuisine, plonge et chambre froide traitées quand le service est fini ; registre et attestation tenus à jour.' },
        { t: 'Boulangeries et épiceries', x: 'Fournil, réserves, livraisons : contrôle des emballages, gel dans les zones chaudes, passages réguliers.' },
        { t: 'Copropriétés du bas de la ville', x: 'Gaines, local à déchets, caves : intervention coordonnée avec le syndic, compte rendu par logement.' },
        { t: 'Résidences et établissements', x: 'Cuisines collectives et offices : traitement planifié pour ne pas laisser une zone infestée au milieu des autres.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des cafards à Villeneuve-le-Roi',
      items: [
        { t: 'Les siphons', x: 'Une fois par semaine, un peu d’eau dans chaque évacuation du sous-sol et des pièces inoccupées.' },
        { t: 'Les jours autour des tuyaux', x: 'Rebouchez les passages dans les murs de cave et sous l’évier avec un mastic adapté.' },
        { t: 'La cuisine', x: 'Aliments en boîtes fermées, gamelles rangées le soir, dessous des appareils nettoyés.' },
        { t: 'La cave', x: 'Pas de cartons ni de vieux tissus empilés : rangez sur étagères, au sec.' },
        { t: 'La surveillance', x: 'Un piège collant au pied de l’escalier de cave et un autre derrière le réfrigérateur signalent tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Villeneuve-le-Roi (94290) : appelez notre société de désinsectisation',
      paras: [
        'Restaurant à quelques jours d’un contrôle, cafards dans une chambre d’enfant, blattes qui sortent en plein jour : ce sont des **urgences**, et nous les plaçons en tête du planning, 7 jours sur 7.',
        'Envoyez l’image d’un cafard par WhatsApp ou composez le **07 68 07 72 19** : prix et horaire vous sont donnés dans la foulée. L’**exterminateur** part de Saint-Maurice équipé pour tout faire au premier passage, sous-sol inclus.',
      ],
    },
    mairieNote: 'À Villeneuve-le-Roi, une infestation dans une copropriété se signale d’abord au **syndic** ; dans un logement loué, au **propriétaire**. Si un problème d’hygiène persiste dans un immeuble malgré vos démarches, il reste possible d’alerter la mairie, compétente pour l’hygiène des bâtiments de la commune.',
  },
}

export default fiche
