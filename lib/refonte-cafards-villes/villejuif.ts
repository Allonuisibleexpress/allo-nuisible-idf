// Cafards à Villejuif (94800), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94076) et dossier maquettes/outils/derat-blocs/dossiers/villejuif.txt.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94076', 'Villejuif')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Cités des Lozaits, de Robert-Lebon et d’Alexandre-Dumas, hôpitaux de Monsivry, commerces de la RD7 autour de Louis-Aragon, pavillons du Bas-Villejuif : sur le plateau de Villejuif, sans rivière, les blattes vivent dans les immeubles et remontent par les égouts. Avant de sortir le moindre produit, nous voulons savoir où niche la colonie.',
  societe: {
    titre: 'Société de désinsectisation à Villejuif (94800) : une ville d’immeubles posée sur le plateau',
    paras: [
      'Avec **60 183 habitants** sur **5,28 km²** (Insee), Villejuif dépasse les **11 400 habitants au km²**. La ville occupe l’extrémité nord du **plateau de Longboyau**, entre les vallées de la Seine et de la Bièvre ; le **Haut-Villejuif** couvre le plateau, le **Bas-Villejuif** descend sur les coteaux à l’est et à l’ouest. D’après Wikipédia, **81,2 % des logements** y sont des appartements, et plus de 85 % du territoire est bâti. Autrement dit, des cuisines empilées, des sous-sols communs et, presque partout, un logement voisin pour une colonie qui déborde.',
      'Dans ces logements, l’insecte que nous traitons le plus est la **blatte germanique**, petite, brun clair, incapable de vivre dehors : elle reste collée aux appareils chauds et aux points d’eau. Aucun cours d’eau ne traverse Villejuif, mais le réseau d’égouts, les regards et les caves des grands ensembles hébergent aussi la **blatte orientale**, plus grosse et noire. Notre **société de désinsectisation** identifie toujours l’espèce avant de choisir le traitement.',
      'Nous partons de **Saint-Maurice** et intervenons à Villejuif tous les jours, soirées et week-ends compris. Nos autres pages pour la ville détaillent nos interventions contre les rongeurs, les punaises, les souris et les fourmis : [dératisation à Villejuif](/deratisation/villejuif), [punaises de lit à Villejuif](/punaises-de-lit/villejuif), [souris à Villejuif](/souris/villejuif), [fourmis à Villejuif](/fourmis/villejuif).',
    ],
  },
  chiffres: [
    { valeur: '11 400 hab/km²', texte: 'à Villejuif (60 183 habitants sur 5,28 km²) : dans ces immeubles serrés, chaque cuisine a des voisines au-dessus, en dessous et sur le côté.', source: GEO },
    { valeur: '81,2 %', texte: 'des logements villejuifois sont des appartements (Wikipédia, 2022). La blatte germanique, qui ne vit qu’à l’intérieur, y profite du chauffage et des gaines communes.', source: wiki('Villejuif', 'habitat et logement') },
    { valeur: 'Aucun', texte: 'cours d’eau ne draine la commune, selon Wikipédia. Les gros cafards noirs que l’on croise au rez-de-chaussée viennent donc des égouts, des regards et des caves, pas de berges.', source: wiki('Villejuif', 'géographie, hydrographie') },
    { valeur: '30 000', texte: 'descendants en un an pour une seule femelle de blatte germanique, quand les conditions sont bonnes (université de Californie). Quelques individus négligés peuvent vite devenir une colonie.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Villejuif : du plateau aux coteaux, où chercher la colonie',
    intro: 'Entre les grands ensembles du **Haut-Villejuif**, les hôpitaux de **Monsivry**, les commerces alignés sur la **RD7**, les jardins des **Hautes-Bruyères** et les pavillons du centre et des coteaux, la ville offre des refuges très différents aux blattes. Voici ce que nos techniciens examinent dans chacun de ces secteurs.',
    zones: [
      {
        nom: 'Les grands ensembles : Lozaits, Robert-Lebon, Alexandre-Dumas',
        texte: 'Ces cités de logements sociaux réunissent plusieurs foyers autour des mêmes **caves**, **vide-ordures** et **locaux à poubelles**. Les blattes germaniques y voyagent de cuisine en cuisine en suivant tuyauteries et conduits techniques, tandis que la blatte orientale occupe plutôt les sous-sols humides. Traiter un logement isolé soulage, mais ne règle pas tout : nous signalons au **bailleur** les points d’entrée et les logements voisins à contrôler.',
        photo: photoVille('villejuif', 'coulee-verte-robert-lebon.jpg', 'La coulée verte au pied des immeubles de la cité Robert-Lebon à Villejuif', 'La **cité Robert-Lebon** : dans ces barres, colonnes montantes et vide-ordures servent d’ascenseur aux blattes.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_coulee_verte_a_Robert-Lebon.jpg'),
      },
      {
        nom: 'Monsivry et les hôpitaux',
        texte: 'Au nord-ouest, le quartier de **Monsivry** accueille les hôpitaux **Paul-Guiraud** et **Paul-Brousse** ; l’institut **Gustave-Roussy** est desservi par la ligne 14. Ces trois noms servent ici de repères pour se situer. Dans les logements du voisinage, du studio à l’appartement familial, nous cherchons la chaleur et l’eau : arrière du réfrigérateur, dessous de l’évier, passage des tuyaux dans la gaine. Le gel est posé dans ces recoins, hors d’atteinte, et l’attestation indique les pièces traitées.',
        photo: photoVille('villejuif', 'hopital-paul-brousse.jpg', 'L’entrée principale de l’hôpital Paul-Brousse à Villejuif', 'L’**hôpital Paul-Brousse**, à Monsivry : un repère du quartier ; dans les logements voisins, nous contrôlons d’abord la cuisine et la salle d’eau.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Hopital_Paul-Brousse_Villejuif.jpg'),
      },
      {
        nom: 'La RD7 et le pôle Louis-Aragon',
        texte: 'L’ancienne **RN7**, aujourd’hui RD7 transformée en boulevard urbain, longe l’est de la ville et dessert les trois stations du métro 7 : **Léo-Lagrange**, **Paul-Vaillant-Couturier** et **Louis-Aragon**, terminus du tramway **T7**. Restaurants, snacks, boulangeries et épiceries s’y succèdent. Fours, groupes frigorifiques et réserves de denrées font le bonheur de la blatte germanique : nous intervenons boutique fermée, avec un registre et un justificatif pour les contrôles.',
        photo: photoVille('villejuif', 'rd7-louis-aragon.jpg', 'La RD 7 vue depuis la station Louis-Aragon à Villejuif, entre immeubles et voies de tramway', 'La **RD7** à Louis-Aragon : sur cet axe commerçant, chaque cuisine de restaurant mérite des visites programmées.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_RD7_Aragon.jpg'),
      },
      {
        nom: 'Les Hautes-Bruyères et le sommet du plateau',
        texte: 'Le **parc départemental des Hautes-Bruyères**, point culminant du Val-de-Marne, a été aménagé sur une ancienne **carrière de sablons** et compte **85 parcelles de jardins familiaux**. Les immeubles qui l’entourent ont des caves et des locaux communs comme ailleurs. Les jardins, eux, attirent davantage les rongeurs que les cafards : la blatte germanique ne vit pas en plein air. En revanche, un abri de jardin humide ou un regard ouvert peut héberger quelques blattes orientales.',
        photo: photoVille('villejuif', 'parc-hautes-bruyeres.jpg', 'Les pelouses et les arbres du parc départemental des Hautes-Bruyères à Villejuif', 'Le **parc des Hautes-Bruyères**, sur le plateau : autour, les résidences gardent leurs propres points faibles, caves et locaux à déchets.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_parc_des_Hautes-Bruyeres.jpg'),
      },
      {
        nom: 'Le centre, l’ancienne Grande rue et les pavillons',
        texte: 'La ville s’est développée autour de l’ancien tracé de la RN7, la « **Grande rue** » (avenue de Paris, rue Jean-Jaurès, avenue de Stalingrad), où se sont installés artisans puis commerçants. Près de l’hôtel de ville, le parc Pablo-Neruda est bordé de **pavillons** ; sur les coteaux du Bas-Villejuif, nous demandons si la maison a un sous-sol, une cave ou un vide sanitaire. Dans un pavillon, nous cherchons d’abord l’entrée par le bas : siphon sec, regard, traversée de canalisation.',
        photo: photoVille('villejuif', 'parc-pablo-neruda-jardin.jpg', 'Un jardin clos de ganivelles face aux pavillons, dans le parc Pablo-Neruda', 'Des **pavillons** face au parc Pablo-Neruda, près de l’hôtel de ville : en maison, les blattes arrivent surtout par le sous-sol et les évacuations.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2023_-_parc_Pablo-Neruda_09.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard à Villejuif : les 4 photos à comparer',
    intro: 'Le cafard d’une cuisine des Lozaits et celui qui sort d’un regard dans une maison du Bas-Villejuif ne sont généralement pas les mêmes. Or le traitement dépend de l’espèce. Regardez ces photos de près ; si vous hésitez, une image envoyée par WhatsApp nous suffit pour vous répondre.',
    items: [
      {
        nom: 'Blatte germanique : la plus répandue en appartement',
        texte: 'Petite (**13 à 16 mm**), de teinte fauve, elle porte sur le dessus du thorax **deux bandes noires** très visibles. Nocturne et grégaire, elle reste près de ce qui chauffe et de ce qui coule : compresseur du frigo, moteur de hotte, dessous d’évier, cafetière. C’est l’espèce que nous recherchons en premier dans les appartements de Villejuif.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte, reconnaissable à ses deux bandes noires sur le thorax.' },
      },
      {
        nom: 'Blatte orientale : le gros cafard noir des égouts',
        texte: 'Comptez **18 à 29 mm** pour cette espèce massive, sombre jusqu’au noir, à la carapace luisante ; elle n’a pas l’agilité de la germanique et ne s’envole jamais. Faute de rivière à Villejuif, elle arrive par les **égouts**, les regards et les caves, puis se faufile dans les pièces par une évacuation à sec ou une fissure autour d’un tuyau. Sa femelle dépose ses oothèques de **12 à 18 œufs** à proximité de la nourriture.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes noires et jeunes rougeâtres, venues des sous-sols.' },
      },
      {
        nom: 'L’oothèque : la preuve d’une ponte',
        texte: 'Étui brun d’**environ 6 mm**, rayé dans la longueur, qui contient une trentaine d’œufs chez la blatte germanique (de 18 à 50 selon les cas). La femelle le porte presque jusqu’à l’éclosion, puis le lâche près d’un abri. Trouver ces capsules vides au fond d’un tiroir ou derrière un appareil signifie que des jeunes sont déjà nés ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** reste fixée à l’abdomen de la **blatte germanique** jusqu’à l’éclosion ou presque.' },
      },
      {
        nom: 'Les nymphes, ou jeunes blattes',
        texte: 'Au sortir de l’œuf, elles mesurent **3 mm environ**, sont foncées, presque noires, et dépourvues d’ailes. Elles muent plusieurs fois avant d’atteindre la taille adulte. Si vous apercevez à la fois de très petits individus et des adultes, la colonie compte plusieurs générations et le traitement ne doit plus attendre ([bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique**, foncées et sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Villejuif en pratique : un plateau sans rivière, des sous-sols creusés et du passage',
    paras: [
      'Aucun cours d’eau ne draine Villejuif : la ville est perchée sur le plateau, entre la Seine et la Bièvre. Les blattes orientales, qui ont besoin d’humidité, y vivent donc dans le **réseau d’assainissement** et les caves. Elles en sortent par les points faibles des bâtiments : siphon d’une douche jamais utilisée, regard de cour mal scellé, gaine technique ouverte en sous-sol. Garder ces points fermés limite nettement leurs visites.',
      'Le sous-sol de la ville a longtemps été exploité. D’après Wikipédia, le **gypse** a été extrait sur les coteaux, notamment à Monsivry, et des **sablières** ont fonctionné aux Hautes-Bruyères. Sous une maison ou un immeuble ancien, une cave fraîche et humide convient à la blatte orientale ; nous l’inspectons dès qu’un gros cafard noir est signalé au rez-de-chaussée.',
      'Près d’un tiers des résidences principales sont des **logements sociaux** (32,3 % en 2018, selon Wikipédia), et 6,7 % des logements étaient vacants en 2022. Un appartement resté vide pendant des mois laisse sécher ses siphons, ce qui ouvre la porte aux blattes des canalisations, et une colonie de blattes germaniques peut y prospérer sans être dérangée. Signaler un logement vacant suspect au gestionnaire fait partie des bons réflexes.',
      'Métro 7 jusqu’à Louis-Aragon, **ligne 14** à Villejuif-Gustave Roussy, tramway **T7** vers Athis-Mons, navette municipale gratuite, lignes de bus : Villejuif voit passer du monde chaque jour, habitants, salariés, étudiants et visiteurs. Ce ne sont pas les voyageurs qui transportent les blattes, ce sont les **cartons**, les sacs de courses, les livraisons et l’électroménager d’occasion. Pour en savoir plus sur leurs voies d’entrée, lisez [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Villejuif (94800) : le déroulé de notre intervention',
    etapes: [
      { t: 'L’estimation à distance', x: 'Photographiez un cafard, ses déjections noires ou une oothèque, et indiquez le nombre de pièces. Avec ces éléments, nous savons à quelle blatte nous avons affaire, combien à peu près, et nous annonçons un prix avant de venir : **dès 120 € TTC** pour un T1 ou un T2, au-delà après devis ([prix d’un traitement des cafards](/tarifs/cafards)).' },
      { t: 'La localisation de la colonie', x: 'Le technicien inspecte à la lampe l’électroménager, l’évier, les charnières, les plinthes et les passages de tuyaux. En cité, il examine la gaine et demande l’accès à la cave ou au local poubelles si besoin ; dans une maison, la visite inclut le sous-sol, ses regards et ses évacuations.' },
      { t: 'Le traitement adapté', x: 'Gel appât professionnel en fines gouttes sur les zones de passage, que les blattes rapportent dans leurs cachettes. Sur une forte infestation, pulvérisation d’un **insecticide professionnel** rémanent par un technicien **Certibiocide**, dans les fissures et derrière les meubles. **Vapeur sèche** sans produit dans les joints et autour des zones de cuisine.' },
      { t: 'Le suivi', x: 'Les œufs protégés dans les oothèques peuvent éclore après la visite ; un contrôle et un complément éventuel de traitement sont prévus selon ce que précise le devis. **Garantie 1 an** ; une attestation vous est laissée, à présenter au bailleur, au syndic ou à un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Villejuif (94800) : cinq exemples types',
    cas: [
      { t: 'La cuisine d’un appartement en cité', x: 'Les blattes reviennent quelques semaines après chaque bombe. Normal : la colonie circule par les colonnes d’eau et les gaines communes. Votre cuisine reçoit le gel, les passages autour des tuyaux sont relevés, et un constat écrit vous permet de réclamer au bailleur une intervention sur toute la colonne.' },
      { t: 'Le vide-ordures ou le local poubelles infesté', x: 'Des cafards dans le hall, près des boîtes aux lettres ou au pied du vide-ordures : le foyer est dans les parties communes. La décision de traiter appartient alors au **bailleur** ou au **syndic**. Écrivez-lui avec photos, fermez bien vos sacs et ne jetez jamais de déchets en vrac dans le conduit.' },
      { t: 'Le snack ou la boulangerie de la RD7', x: 'Fours, plonge, réserve, vitrines réfrigérées : un commerce alimentaire garde chaleur et humidité en permanence. Nos visites ont lieu rideau baissé, et le commerçant garde un dossier complet (programme, cahier de passages, justificatifs), comme le prévoit le règlement (CE) 852/2004 ([plan de lutte contre les nuisibles en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le pavillon du Bas-Villejuif', x: 'Le soir, de grosses blattes sombres traversent la douche du bas ou la buanderie : la blatte orientale est montée des égouts ou de la cave. Le technicien s’occupe du niveau inférieur et des pièces humides, teste chaque évacuation et vous montre les fissures à combler ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Le studio du personnel ou de l’étudiant', x: 'Une kitchenette, un frigo top, un micro-ondes : dans un petit logement près des hôpitaux, nous ouvrons l’inspection par le moteur du réfrigérateur. Le traitement repose d’abord sur un gel bien placé. Si les blattes étaient là à l’arrivée, c’est en principe au propriétaire ou à la résidence de payer.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Villejuif : qui doit payer le traitement, bailleur, locataire ou copropriété ?',
    paras: [
      'Un propriétaire qui loue doit, selon l’article 6 de la loi du 6 juillet 1989, livrer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes découvertes en emménageant, ou dans les premiers jours, se signalent donc à lui par courrier, photos datées jointes : c’est en principe à lui de faire traiter.',
      'Plus tard dans le bail, des cafards cantonnés à votre appartement et dus à la façon de l’occuper restent en général à vos frais. Dès que l’infestation gagne **plusieurs logements**, les **caves**, le **vide-ordures** ou le **local poubelles**, l’organisation d’un traitement global incombe au bailleur ou au syndic. Le coût de la désinsectisation des communs figure, d’après service-public.fr, parmi les **charges récupérables** que l’on retrouve sur le décompte des locataires.',
      'À Villejuif, où près d’un tiers des résidences principales relèvent du logement social, le bon réflexe consiste à prévenir le gardien et le bailleur en même temps que vos voisins de palier. Traiter toute une colonne d’un coup revient moins cher et dure plus longtemps qu’une succession d’interventions isolées ([nuisibles en location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un traitement contre les cafards à Villejuif ?', a: 'Un T1 ou un T2 démarre à **120 € TTC**. Pour une maison avec sous-sol, une grande surface ou une boutique, le prix est établi sur devis gratuit, toujours communiqué avant notre venue ([le détail de nos prix](/tarifs/cafards)).' },
    { q: 'Intervenez-vous en urgence à Villejuif, même le soir ?', a: 'Oui, du lundi au dimanche, en soirée comme le week-end, sans majoration. Nous partons de Saint-Maurice. Pour les commerces de la RD7 et les cuisines de foyers, nous adaptons l’horaire pour ne pas gêner l’activité.' },
    { q: 'J’habite aux Lozaits ou à Robert-Lebon : pourquoi les cafards reviennent sans cesse ?', a: 'Parce que dans un grand ensemble, la colonie circule par les **colonnes d’eau**, les gaines et le vide-ordures. Tant qu’un logement voisin reste infesté, elle revient. Faites traiter votre appartement, bouchez les passages autour des tuyaux et demandez au bailleur un traitement coordonné de la colonne.' },
    { q: 'Ma cité a un vide-ordures plein de cafards : que faire ?', a: 'Prévenez le bailleur par écrit, avec photos : conduit et local à déchets appartiennent aux communs, c’est donc lui qui fait traiter, quitte à répercuter le coût dans les charges. Chez vous, nouez soigneusement vos sacs et ne jetez jamais de restes alimentaires en vrac.' },
    { q: 'Il n’y a pas de rivière à Villejuif : d’où viennent les gros cafards noirs ?', a: 'Des **égouts** et des **caves**. La blatte orientale, qui aime l’humidité, vit dans le réseau d’assainissement et remonte par un siphon sec, un regard mal fermé ou un passage de canalisation. Remplissez régulièrement les siphons peu utilisés et faites boucher les trous autour des tuyaux.' },
    { q: 'Traitez-vous les cuisines des foyers, des Ehpad et des bureaux ?', a: 'Oui. Les passages sont calés en dehors des services, les produits (tous autorisés) sont posés là où personne ne peut y toucher, et l’établissement dispose d’un programme écrit, d’un cahier de suivi et d’une attestation après chaque visite. La fréquence s’adapte au niveau de risque de chaque cuisine ou office.' },
    { q: 'Je tiens un restaurant sur la RD7 : quelles sont mes obligations ?', a: 'Le règlement (CE) 852/2004 impose à tout exploitant alimentaire des procédures de lutte contre les nuisibles. En pratique : un plan de lutte, des passages réguliers, un registre et des justificatifs à présenter lors d’un contrôle. Nous vous fournissons l’ensemble, avec des visites hors service.' },
    { q: 'Mon pavillon du Bas-Villejuif a une cave profonde : par où passent les cafards ?', a: 'D’abord par le niveau inférieur : un regard dans la cour, une évacuation de buanderie restée sans eau, un soupirail, le tour d’un tuyau. Si la cave est fraîche et humide, elle offre ce que recherche la blatte orientale. Cave et pièces humides sont traitées ensemble, et vous repartez avec la liste des ouvertures à fermer.' },
    { q: 'Les jardins familiaux des Hautes-Bruyères attirent-ils les cafards ?', a: 'Peu. La blatte germanique ne vit qu’à l’intérieur des bâtiments et ne s’installe pas dans un potager. Les jardins attirent plutôt les rongeurs. Un abri humide ou un regard ouvert peut accueillir quelques blattes orientales, mais pour les cafards d’appartement, le problème vient de l’immeuble, pas du parc.' },
    { q: 'L’appartement d’à côté est vide depuis longtemps : peut-il causer mes cafards ?', a: 'Oui. Sans occupant, plus personne ne fait couler l’eau : les siphons se vident et les blattes des égouts trouvent la voie libre, et une colonie peut s’y développer sans être vue. Signalez-le au gestionnaire ou au syndic : le logement vide doit être traité en même temps que le vôtre.' },
    { q: 'Je loue un studio près des hôpitaux : le traitement est-il compliqué ?', a: 'Non, une petite surface demande peu de préparation ; le nombre de passages dépend de l’infestation et figure sur le devis. Dégagez l’évier, le réfrigérateur et le micro-ondes avant notre arrivée. Si les cafards étaient présents dès votre entrée, prévenez le propriétaire par écrit : c’est en principe à lui de prendre le traitement en charge.' },
    { q: 'Une personne fragile vit chez moi : quelle méthode choisir ?', a: 'Nous privilégions alors le **gel appât**, posé en petites quantités hors d’atteinte, et la **vapeur sèche**, sans produit. Si une pulvérisation est nécessaire, la personne quitte le logement quelques heures et nous aérons avant son retour. Signalez-nous sa situation dès l’appel pour que le technicien prépare la bonne méthode.' },
    { q: 'Dans combien de temps serai-je débarrassé des cafards ?', a: 'L’université de Californie compte **une semaine ou davantage** avant qu’un gel appât fasse visiblement reculer les blattes ; on fait le bilan au bout de trois semaines environ. Apercevoir quelques blattes après le passage fait partie du processus : elles mangent le gel puis meurent dans leurs cachettes.' },
    { q: 'J’ai déjà mis du gel du supermarché, sans effet : pourquoi ?', a: 'Les causes habituelles : des points posés à l’écart des trajets, de gros paquets que les blattes évitent, ou une bombe passée juste à côté qui rend l’appât repoussant. Le produit compte, mais l’emplacement compte davantage ([pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Une petite bête brune dans ma salle de bains : est-ce forcément un cafard ?', a: 'Pas toujours. Poissons d’argent, punaises, certains coléoptères ou grillons peuvent prêter à confusion. Comparez avec nos photos ou envoyez-nous la vôtre : l’identification est gratuite ([les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Les cafards peuvent-ils rendre malade ?', a: 'Ils vont des égouts au plan de travail sans s’essuyer les pattes et peuvent contaminer la nourriture. Surtout, leurs crottes et leurs exuvies libèrent des **allergènes** reconnus pour aggraver l’asthme, chez l’enfant en premier lieu. Mieux vaut agir dès les premiers signes dans une cuisine.' },
    { q: 'Je vois des cafards jusque dans la chambre : est-ce grave ?', a: 'C’est un signe à prendre au sérieux : la colonie déborde de la cuisine ou suit une gaine. Cherchez à proximité une source de chaleur ou d’eau, et ne gardez pas de nourriture dans la pièce. Le traitement doit alors couvrir plusieurs pièces ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Comment préparer le logement avant le passage du technicien ?', a: 'Sortez tout du placard d’évier, enfermez les denrées dans des contenants étanches, et si possible écartez du mur le frigo et la cuisinière. N’utilisez aucun insecticide dans les jours qui précèdent et ne lavez pas les plinthes à grande eau la veille.' },
    { q: 'Travaillez-vous aussi dans les villes voisines de Villejuif ?', a: 'Oui, nos tournées couvrent chacune des communes qui touchent Villejuif : [Ivry-sur-Seine](/cafards/ivry-sur-seine), [Vitry-sur-Seine](/cafards/vitry-sur-seine), [Le Kremlin-Bicêtre](/cafards/le-kremlin-bicetre), [Arcueil](/cafards/arcueil), [Cachan](/cafards/cachan), [L’Haÿ-les-Roses](/cafards/l-hay-les-roses) et [Chevilly-Larue](/cafards/chevilly-larue), et au-delà l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Par où commencer pour un devis cafards à Villejuif ?', a: 'Le plus rapide : une image par WhatsApp (la bête, ses crottes ou un étui d’œufs) et la surface du logement. Vous pouvez aussi composer le **07 68 07 72 19**. Nous revenons vers vous avec l’espèce, le degré d’infestation et un chiffrage écrit, gratuit et non contraignant.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villejuif', 'géographie, hydrographie, logement, transports, parcs'),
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
      titre: 'Traitement des cafards à Villejuif (94800) : l’essentiel à savoir',
      points: [
        '**Prix villejuifois** : 120 € TTC minimum pour un T1 ou un T2, chiffrage offert pour une maison, un grand appartement ou une boutique ([nos prix](/tarifs/cafards)).',
        '**Germanique ou orientale** : la première hante les cuisines, la seconde le réseau d’égouts et les caves.',
        '**La colonie d’abord** : électroménager, évier, gaines, vide-ordures, caves, regards.',
        '**Gel appât** pour commencer, **insecticide professionnel** quand la population l’exige, **vapeur sèche** quand on veut éviter tout produit.',
        '**Un an de garantie**, et un document écrit utilisable auprès du bailleur, du syndic ou des services d’hygiène.',
        '**En cité** : vide-ordures, caves et locaux poubelles relèvent du bailleur.',
        '**Sept jours sur sept**, horaires du soir inclus, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Nous n’avançons aucun chiffre sans référence : universités américaines, Wikipédia, textes de loi. La reproduction des blattes est expliquée pas à pas dans le [cycle de vie du cafard](/blog/cycle-de-vie-cafard), nos techniques sur la page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'En bas de page, des clients montrent leur cuisine une fois le traitement terminé. Un doute sur l’insecte ? Voyez [les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre) et [les jeunes blattes](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Gel, insecticide ou vapeur : comment nous traitons les cafards à Villejuif',
      intro: 'Une barre des Lozaits, un snack de la RD7, la cave d’une maison des coteaux : trois terrains, trois façons de faire. Le choix se fait avec vous, en fonction de l’espèce, de l’ampleur et des occupants.',
      items: [
        { t: 'Le gel appât', x: 'Quelques gouttes sur les bons trajets : l’insecte s’en nourrit, rentre au nid et y meurt, entraînant d’autres blattes avec lui. Pour l’université de Californie, cet appât surpasse les pulvérisations, pourvu qu’il soit placé avec soin.' },
        { t: 'L’insecticide professionnel', x: 'Sur une colonie bien implantée, un technicien **Certibiocide** traite fentes, bas de murs, conduits et dos du mobilier avec un produit à longue action, loin de tout ce qui touche aux repas. Le gel finit le travail.' },
        { t: 'La vapeur sèche', x: 'Brûlante et quasiment sèche, elle détruit adultes et capsules d’œufs dans les interstices de carrelage et sous les appareils, sans le moindre produit. Adaptée aux cuisines, aux logements avec enfants et aux personnes fragiles.' },
        { t: 'Le colmatage', x: 'Passages de tuyaux, coffrages, gaines ouvertes : en immeuble, ce sont les routes des blattes entre logements. Nous les signalons ou les rebouchons, sinon la colonie du voisin revient par le même chemin.' },
        { t: 'Ce qu’il ne faut pas faire', x: 'Aérosols et fumigènes chassent la colonie au fond des cloisons ou chez le voisin, et imprègnent le gel d’une odeur qui le rend inutile. L’infestation se déplace au lieu de disparaître ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Villejuif : pourquoi confier vos cafards à notre société de désinsectisation',
      items: [
        { t: 'Le prix avant tout déplacement', x: 'Pour un T1 ou un T2, la base est de 120 € TTC ; le reste se chiffre gratuitement d’après vos photos.' },
        { t: 'Une espèce identifiée', x: 'Blatte germanique ou orientale : l’une vit dans la cuisine, l’autre dans les égouts et les caves. Le traitement suit.' },
        { t: 'Une vraie recherche', x: 'Appareils déplacés, plinthes contrôlées, gaines et regards inspectés : nous trouvons la colonie avant de traiter.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** est obligatoire chez nous ; les produits employés sont homologués et disposés hors d’atteinte des petits comme des animaux.' },
        { t: 'Une attestation détaillée', x: 'Elle récapitule ce qui a été traité, par où passent les blattes et ce qu’il reste à faire, de quoi convaincre un bailleur ou rassurer un inspecteur.' },
        { t: 'Une équipe du Val-de-Marne', x: 'Basés à Saint-Maurice, nous connaissons les cités, les commerces et les pavillons de Villejuif, et revenons facilement contrôler.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite à Villejuif : ce qui aide, ce qui nuit',
      faire: [
        'Placer **pain de mie, semoule, gâteaux secs et croquettes** dans des contenants fermés.',
        'Laver la vaisselle et **essuyer l’évier** avant d’aller dormir.',
        'Descendre la **poubelle** chaque soir, sac noué, sans rien jeter en vrac dans le vide-ordures.',
        'Verser de l’eau dans les **siphons** peu utilisés.',
        'Prendre une **photo** du cafard, de ses traces ou d’une oothèque.',
      ],
      eviter: [
        'Les **bombes** et **fumigènes**, qui éparpillent les blattes.',
        'Un grand **ménage à l’eau** des bas de murs juste avant notre arrivée.',
        'Écraser une femelle porteuse d’**oothèque** sans jeter la capsule dans un sac fermé.',
        'Changer de pièce un **appareil infesté**.',
        'Compter sur **le froid** : un immeuble chauffé reste accueillant tout l’hiver.',
      ],
      note: 'Pour comprendre comment une colonie s’installe chez vous : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Villejuif, quatre éléments font le prix : combien de pièces sont touchées, l’espèce, l’ampleur de l’infestation et, pour un pavillon, le sous-sol à traiter. Il vous est communiqué sur photo ou au téléphone, avant toute intervention.',
    garantie: {
      titre: 'Les cafards reviennent à Villejuif ? Ce que couvre notre garantie',
      paras: [
        'Avant de retraiter, nous voulons comprendre pourquoi les blattes sont revenues. Dans un grand ensemble, nous vérifions si un **logement voisin**, une **colonne** ou un **vide-ordures** sont restés infestés ; dans une maison des coteaux, s’il y a une évacuation sans eau ou un regard sans couvercle. D’autres fois, des œufs éclos après notre départ, un paquet de biscuits ouvert ou un coup d’aérosol sur le gel suffisent à expliquer le retour.',
        'La garantie vaut **douze mois** sur les pièces traitées : le technicien repasse, vérifie et refait le traitement nécessaire. Si les insectes arrivent de chez un voisin ou des communs, il l’écrit noir sur blanc, ce qui aide à obtenir du **bailleur** ou du **syndic** une action à l’échelle de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux, foyers et bailleurs de Villejuif : un suivi contre les cafards',
      intro: 'Restauration, commerce alimentaire, cuisine de foyer ou d’Ehpad : le règlement (CE) 852/2004 vous oblige à tenir les nuisibles à distance et à pouvoir le prouver.',
      items: [
        { t: 'Restaurants, snacks et boulangeries', x: 'Fours, plonge, réserves, vitrines : visites en dehors des heures de vente, programme écrit, cahier de suivi, justificatifs à jour.' },
        { t: 'Bureaux et Ehpad', x: 'Coins repas, offices, cuisines : passages programmés hors activité, produits autorisés, traçabilité complète.' },
        { t: 'Bailleurs sociaux et syndics', x: 'Campagnes par cage ou par barre, vide-ordures, caves et locaux à déchets inclus, et un rapport logement par logement.' },
        { t: 'Résidences et foyers', x: 'Studios, kitchenettes et cuisines partagées : interventions coordonnées pour ne laisser aucune chambre infestée entre deux chambres traitées.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter que les cafards reviennent à Villejuif',
      items: [
        { t: 'L’humidité', x: 'Faites réparer les fuites, essuyez évier et douche le soir, et remplissez chaque semaine les siphons peu utilisés.' },
        { t: 'La nourriture', x: 'Aliments en boîtes fermées, gamelles rangées la nuit, plaques et dessous d’appareils débarrassés des miettes.' },
        { t: 'Les accès', x: 'Joint autour de chaque conduite, coffrage revissé, couvercle de regard bien en place : la colonie du voisin perd son chemin.' },
        { t: 'Les déchets', x: 'Sacs noués, jamais de restes en vrac dans le vide-ordures, poubelle de cuisine avec couvercle.' },
        { t: 'La surveillance', x: 'Quelques pièges collants derrière le réfrigérateur et sous l’évier montrent immédiatement tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Villejuif (94800) : notre société de désinsectisation intervient rapidement',
      paras: [
        'Blattes qui se promènent à midi, inspection d’hygiène imminente dans un restaurant, logement d’une personne âgée ou malade envahi : ces **urgences** passent devant le reste de notre planning, week-end compris.',
        'Un coup de fil au **07 68 07 72 19** ou une photo par WhatsApp, et vous recevez tarif et rendez-vous. L’**exterminateur de cafards** qui arrive de Saint-Maurice a tout dans son véhicule (gel, pulvérisateur, vapeur) : le traitement démarre dès qu’il franchit la porte.',
      ],
    },
    mairieNote: 'À Villejuif, des blattes dans les communs d’une résidence concernent avant tout le **bailleur** ou le **syndic**, à alerter par lettre avec photos. Sans réponse, et si l’hygiène du bâtiment ou d’un logement est menacée, la mairie, chargée de la salubrité sur la commune, peut être saisie.',
  },
}

export default fiche
