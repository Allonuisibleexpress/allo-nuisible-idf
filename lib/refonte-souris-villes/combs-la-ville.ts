import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Combs-la-Ville, refonte du 23/12/2026. Angle : une ville entre forêt de Sénart, Yerres et cultures céréalières, des maisons
// spacieuses des années 1970 et 1980 ; bien identifier le rongeur (souris, mulot, lérot, rat) avant de traiter.
// Faits : Insee RP 2023 (77122) et article Wikipédia (localisation, communes limitrophes, terres arables 46,3 % en 2018, céréales et
// oléoprotéagineux en 2010, 4 exploitations, gare de 1849 reconstruite en 1981, toponymie « combe », église Saint-Vincent).
// Écartés : passages sur le commerce (jugements non sourcés), enseignes, personnalités, nom du moulin, assainissement contradictoire.
const GEO = geo('77122', 'Combs-la-Ville')
const WIKI_VILLE = wiki('Combs-la-Ville', 'forêt de Sénart, Yerres, plateau de Brie, communes limitrophes, occupation des sols, agriculture, gare, église Saint-Vincent, toponymie')
const INSEE_CLV = { label: 'Insee, dossier complet, Combs-la-Ville (77122) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77122' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une forêt à l’ouest, une rivière au nord, le plateau de Brie à l’est et au sud : à Combs-la-Ville, les petits rongeurs ne manquent pas de points de départ. Encore faut-il savoir lequel a choisi votre buanderie. Nous identifions l’animal, nous le capturons, puis nous fermons la maison à sa mesure, au millimètre près.',
  societe: {
    titre: 'Société de dératisation à Combs-la-Ville (77380) : identifier le rongeur, puis fermer la maison',
    paras: [
      'Le nom de la commune vient d’un mot celtique qui a donné « combe », la vallée (Wikipédia). La géographie n’a pas menti : **23 350 habitants** (Insee) vivent ici entre la **forêt de Sénart**, l’**Yerres** et le **plateau de Brie**. Ce cadre a un prix. Souris domestique, mulot, lérot ou jeune rat peuvent laisser des traces voisines, alors que chacun appelle une réponse particulière. Notre société de dératisation commence par mettre un nom sur la bête.',
      'L’autre particularité tient à la taille des logements. **5 100 maisons** représentent la moitié du parc, et près d’un tiers des résidences principales ont **cinq pièces ou plus** (Insee, 2023). Sous-sol, buanderie, combles, abri : la souris a le choix de ses étapes, et le propriétaire ne visite pas chaque recoin tous les mois. Notre méthode consiste à réduire la surface de recherche au lieu de semer des pièges dans toute la maison.',
      'Le technicien, titulaire du **Certibiocide**, rejoint Combs depuis Saint-Maurice, week-end compris. Un large trou creusé sous la terrasse concerne plutôt la page [dératisation à Combs-la-Ville](/deratisation/combs-la-ville). Si l’hiver vous amène aussi des insectes dans la cuisine, voyez les [fourmis à Combs-la-Ville](/fourmis/combs-la-ville) ou les [cafards à Combs-la-Ville](/cafards/combs-la-ville).',
    ],
  },
  chiffres: [
    { valeur: '44,1 %', texte: 'des résidences principales de Combs-la-Ville ont été achevées entre 1971 et 1990 (Insee, 2023). Leurs portes de garage, grilles et joints d’origine arrivent à un âge où il faut les tester un par un.', source: INSEE_CLV },
    { valeur: '3 103', texte: 'résidences principales ont au moins cinq pièces, soit 32,4 % (Insee, 2023). Plus une maison est vaste, plus il est utile de suivre les traces avant de poser le moindre piège.', source: INSEE_CLV },
    { valeur: '46,3 %', texte: 'du territoire était occupé par des terres arables en 2018, selon Wikipédia. Moisson et labour peuvent déplacer les petits rongeurs qui y vivent.', source: WIKI_VILLE },
    { valeur: '6 mm', texte: 'd’ouverture environ : le seuil retenu par l’université de Californie pour le passage d’une souris. Un joint de garage aplati dans un angle dépasse aisément cette mesure.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Où chercher les souris à Combs-la-Ville ? Du bourg à la plaine, cinq terrains',
    intro: 'La commune s’étend sur **14,52 km²** et l’on y passe vite d’une rue commerçante à une haie, puis à un champ. Pour chaque terrain, une porte d’entrée paraît plus probable que les autres. C’est par elle que nous débutons, sans exclure la suite.',
    zones: [
      {
        nom: 'Le vieux bourg, autour de Saint-Vincent',
        texte: 'L’**église Saint-Vincent** a été reconstruite au début du XXe siècle en gardant un clocher carré plus ancien (Wikipédia). À ses pieds, des maisons de ville, des façades de meulière et de brique, des portails pleins. Une cave ancienne s’inspecte lentement : soupirail, trappe condamnée, trou laissé par un tuyau remplacé. Quand un mur est partagé avec le voisin, une souris peut visiter deux cuisines. Le traitement le plus cohérent est alors celui que l’on organise ensemble.',
        photo: photoVille('combs-la-ville', 'maison-meuliere.jpg', 'Maison de meulière et de brique derrière une grille noire à piliers de brique, à Combs-la-Ville', 'Une **maison de meulière et de brique** : entre deux pierres irrégulières, un joint manquant se remarque à peine et se bouche au mortier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Sommeville_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'La vallée de l’Yerres, au nord',
        texte: 'Un ancien moulin, une chute d’eau, des arbres penchés : la rivière borde la commune au **nord**. On y pense d’abord au surmulot, et l’on oublie la souris qui passe l’hiver dans le cabanon. Près de l’eau, nous commençons par séparer les indices : galerie dans la berge d’un côté, petites crottes dans un tiroir de l’autre. Les matériaux de fermeture doivent supporter l’humidité, ce qui écarte la paille de fer, sujette à la rouille.',
        photo: photoVille('combs-la-ville', 'moulin.jpg', 'Un ancien moulin au bord de l’Yerres à Combs-la-Ville', 'Un **ancien moulin sur l’Yerres** : au bord de l’eau, le premier travail consiste à dire si les traces viennent d’un rat ou d’une souris.', 'Yulyan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Lalique_%C3%A0_Combs-la-Ville.JPG'),
      },
      {
        nom: 'Les rues à haies et les lotissements',
        texte: 'Cyprès, photinias, lierre : dans certaines rues, la **haie** forme un mur continu. Une souris y avance cachée, avant de traverser une allée de deux mètres pour gagner le garage. Tailler le bas sur une vingtaine de centimètres change déjà la donne, parce que l’animal évite les espaces découverts. Dans un lotissement, nous conseillons de comparer avec la maison voisine : si deux pavillons ont été construits sur le même modèle, un défaut constaté sur l’un doit être recherché sur l’autre.',
        photo: photoVille('combs-la-ville', 'talus-haies.jpg', 'Trottoir surélevé contre un talus herbeux et une épaisse haie de cyprès et de lierre, à Combs-la-Ville', 'Une **haie dense jusqu’au sol** : dans un jardin, dégager le pied des arbustes prive la souris de son trajet couvert vers la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Varennes_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_2.jpg'),
      },
      {
        nom: 'La gare de Combs-la-Ville - Quincy',
        texte: 'Ouverte en **1849** et reconstruite en **1981** (Wikipédia), la gare est aujourd’hui desservie par le RER D. Autour d’une station, nous nous intéressons aux immeubles plus qu’aux rails : hall, parking, local à vélos, local à déchets. Une résidence peut avoir été bien construite et garder un vide de deux doigts autour d’une descente d’eaux usées. Pour les occupants qui partent tôt et rentrent tard, un piège connecté dans un local commun évite les rondes inutiles.',
        photo: photoVille('combs-la-ville', 'voie-ferree-1.jpg', 'La voie ferrée de Paris à Lyon à Combs-la-Ville, entre deux talus boisés', 'La **voie ferrée** et ses talus plantés : dans une résidence proche, nous contrôlons les portes du parking et le local à déchets.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ligne_Ferroviaire_Paris_Lyon_Marseille_Saint_Charles_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'La plaine, les prés et la lisière de Sénart',
        texte: 'Dans la **Brie française**, les exploitations de la commune étaient tournées en 2010 vers les **céréales et les oléoprotéagineux** (Wikipédia). À l’ouest, la **forêt de Sénart** prend le relais. Une maison en bordure peut voir passer des rongeurs qui n’ont rien de domestique. Certains entrent quelques jours, d’autres s’installent dans les combles. Avant tout traitement, nous demandons l’heure des bruits, la hauteur où on les entend et une photo des crottes.',
        photo: photoVille('combs-la-ville', 'moutons-pre.jpg', 'Trois moutons noirs à cornes qui broutent dans un pré parsemé de feuilles rouges, à Combs-la-Ville', 'Un **pré de Combs-la-Ville** en automne : près d’une pâture, le grain et l’aliment pour animaux se gardent dans des contenants fermés.', 'Manchesterunited1234', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moutons_noirs_(Hebrideans)_-_(Combs-la-Ville,_FR77)_-_02-10-2025_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris, mulot, lérot ou rat à Combs-la-Ville : les indices qui orientent le traitement',
    intro: 'Près d’une forêt, un bruit de pattes au grenier ne suffit pas à conclure. Nous écartons les hypothèses une à une, grâce à la taille, aux restes, au lieu et à l’accès. Voici de quoi faire un premier tri vous-même.',
    items: [
      {
        nom: 'La taille, premier filtre',
        texte: 'La souris domestique adulte pèse de **11 à 30 g** (Wikipédia). Elle atteint **13 à 18 cm** quand on compte la queue, longue de **7,5 à 10 cm** d’après l’université de Californie. Si l’animal vu dans les combles a une queue touffue, ce n’est pas elle. S’il a la carrure d’un cochon d’Inde, pensez au rat. Une vidéo de trois secondes vaut mieux qu’une description, et notre fiche [rat ou souris, comment trancher](/blog/rat-ou-souris-comment-reconnaitre) complète l’examen.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : pelage gris, queue fine et longue. En lisière de Sénart, comparez avec soin avant d’accuser.' },
      },
      {
        nom: 'Les déjections, deuxième filtre',
        texte: 'Entre **3 et 6 mm** : la souris. Bien au-delà : le rat. Un seul individu en laisse **50 à 75 par jour** (université du Nebraska), si bien qu’une buanderie peut paraître envahie alors qu’ils sont peu à y passer. Regardez sur les tuyaux, au-dessus de la chaudière et dans les coins de l’abri. La **salmonellose** fait partie des maladies associées aux souris : lavez-vous les mains après toute vérification. Exemples en images dans [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'L’échelle donnée par **deux pièces de monnaie** : à la maison, une règle d’écolier posée à côté des crottes fait aussi bien l’affaire.' },
      },
      {
        nom: 'Le garde-manger, troisième filtre',
        texte: 'La souris domestique s’attache à nos réserves. Un cellier où le riz s’écoule d’un sachet, un placard à l’odeur **musquée**, un torchon effiloché emporté pour garnir un nid : tout cela la désigne. Des coquilles et des noyaux entassés dans un abri font davantage penser à un visiteur du dehors. Avant de tout laver, retenez l’emplacement exact. Il nous servira pour poser les pièges, et la marche à suivre figure dans [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **placard visité** : dans un cellier, commencez par l’étagère du bas et par l’angle le plus éloigné de la porte.' },
      },
      {
        nom: 'L’accès, preuve finale',
        texte: 'Une souris entre là où un doigt ne passe pas. L’angle d’une porte basculante, un évent de sèche-linge, le trou d’un câble de portail : **6 mm** environ et le tour est joué. Pour savoir si l’ouverture sert, glissez-y le soir une boulette de papier et regardez au matin si elle a bougé. L’université du Nebraska préconise ensuite un **grillage à mailles de 6 mm**, du **mortier** ou une **fibre d’inox**. Notre page sur [les points d’entrée](/blog/souris-par-ou-entrent-elles) en montre d’autres.',
        photo: { ...PH_FENTE, legende: 'Une **petite souris dans un interstice** : contre un mur de meulière ou une bordure de terrasse, cet espace se ferme avec un matériau dur.' },
      },
    ],
  },
  local: {
    titre: 'Souris à Combs-la-Ville : l’influence de la forêt, des récoltes et des grandes maisons',
    paras: [
      'La ville a changé d’échelle en deux générations. L’Insee dénombrait **2 395 logements en 1968** et **10 062 en 2023**. Elle s’est donc étendue, dans une commune où la plaine cultivée garde une large place. Les maisons et les champs se font encore face par endroits, et la frontière n’est pas étanche : un petit rongeur ne lit pas les plans d’urbanisme. Quand la nourriture se raréfie dehors, il longe un fossé, une haie, puis une façade.',
      'Le calendrier local tient en deux temps. À la fin de l’été, les **récoltes** suppriment le couvert. À l’automne, les nuits froides rendent les sous-sols attirants. Entre les deux, vous disposez de quelques semaines pour contrôler une maison à tête reposée. En pleine saison froide, une souris installée au chaud se reproduit encore : l’université de Californie évoque **5 à 10 portées par an**, de cinq ou six petits.',
      'Une grande maison donne une fausse impression de sécurité. On croit avoir une souris « au sous-sol », or elle circule par le coffrage qui monte à l’étage. Comme elle reste en général à moins de **9 mètres** du nid, deux foyers de traces éloignés peuvent révéler deux groupes différents. C’est pour cette raison que notre traitement est conçu **zone par zone**, avec des repères pour chaque niveau, et non au hasard des pièces.',
      'Les appartements ne sont pas oubliés : ils forment **48,5 %** des logements. Le sujet y est plus collectif. Un local à vélos dont la porte reste calée ouverte, un cellier de parking rempli de vieux meubles, une gaine jamais refermée après l’arrivée de la fibre suffisent à relier plusieurs étages. Dans ce cas, un signalement isolé aide peu, alors qu’un message commun au syndic permet une inspection complète.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-souris à Combs-la-Ville (77380) : de l’enquête à la dernière grille posée',
    etapes: [
      { t: 'L’enquête par photo', x: 'Joignez une règle ou une pièce à votre photo et envoyez-la sur WhatsApp, ou téléphonez au **07 68 07 72 19**. Nous vous dirons si l’hypothèse de la souris tient. Un appartement se traite **dès 120 € TTC** ; une maison reçoit un devis gratuit, dont les éléments sont présentés dans [nos prix de dératisation](/tarifs/deratisation).' },
      { t: 'Le plan de la maison', x: 'Sur place, nous découpons le logement en zones : garage et sous-sol, cuisine, étage, combles, annexes. Chacune est classée avec traces, sans trace ou à vérifier. Ce tri évite d’encombrer des pièces saines et montre par où l’animal monte.' },
      { t: 'La campagne de capture', x: 'Des pièges par paires dans les zones actives, contre les murs, avec une plaque engluée si l’espace est trop plat. Un appât professionnel sous clé peut s’ajouter en cas de présence étendue. Il lui faut plusieurs jours pour agir. Enfants, chiens et poules sont pris en compte avant la pose.' },
      { t: 'La maison refermée', x: 'Grille à mailles fines, mortier, profil de bas de porte : chaque accès trouvé reçoit la solution qui lui convient. Un retour est programmé si besoin, selon le devis. L’attestation clôt le traitement et la **garantie court pendant un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Combs-la-Ville (77380) : cinq situations types, cinq réponses',
    cas: [
      { t: 'Le pavillon de cinq pièces des années 1980', x: 'Traces au sous-sol, bruit au premier étage, rien au rez-de-chaussée. Dans cette situation type, un coffrage de tuyaux relie les deux niveaux. Nous plaçons les pièges à sa base et à son sommet, puis nous refermons les deux extrémités. Le salon n’a pas besoin d’être équipé.' },
      { t: 'La maison de lisière et ses combles bruyants', x: 'Les pas sont lourds, réguliers, et ne descendent jamais à la cuisine. Il peut s’agir d’un lérot ou d’un autre rongeur. Nous cherchons d’abord crottes et restes de repas, car un piège à souris posé trop tôt ne résout rien. La fermeture sous toiture se fait une fois l’animal identifié et sorti.' },
      { t: 'L’abri de jardin aux semences', x: 'Pelouse, tournesol, maïs pour les poules : tout est dans des sacs en papier. L’abri n’a pas à devenir hermétique, il doit cesser de nourrir. Bidons métalliques, sol dégagé, piège multicapture à proximité, puis contrôle de la façade la plus proche.' },
      { t: 'La résidence avec boxes et celliers', x: 'Plusieurs copropriétaires trouvent des cartons percés en sous-sol. Le syndic fait ouvrir les celliers le même matin, les encombrants sont écartés des murs, et le traitement couvre l’ensemble du niveau. Les appartements reliés par une gaine sont vérifiés dans la foulée.' },
      { t: 'La boulangerie ou le petit commerce de bouche', x: 'Farine, graines et chaleur du fournil réunissent les conditions rêvées pour une souris. Nous intervenons après la fermeture, à distance des plans de travail. Les sacs sont surélevés, les bas de portes repris, et l’attestation rejoint les documents d’hygiène de l’exploitant.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des souris à Combs-la-Ville : la part du propriétaire, du locataire et de la copropriété',
    paras: [
      'La situation la plus répandue est aussi la plus simple. À Combs-la-Ville, **62 %** des ménages sont propriétaires de leur résidence principale (Insee, 2023). Ils commandent le traitement, choisissent entre appât et méthode sans raticide, et décident des petits travaux de fermeture. Si vous venez d’acheter, relisez les diagnostics et les photos de la visite, puis demandez conseil à votre notaire avant de vous retourner contre le vendeur.',
      'Vous êtes locataire, comme **36,6 %** des ménages ? Le bailleur doit fournir un logement sans infestation de nuisibles : c’est l’article 6 de la loi du 6 juillet 1989, et Service-public.fr reprend ce critère pour définir un logement décent. Envoyez-lui un courrier daté qui décrit les pièces touchées. De votre côté, rangez les aliments et laissez l’accès au technicien. En cas de blocage, l’**ADIL** puis le **conciliateur de justice** sont les bons recours.',
      'En résidence, les celliers, locaux à vélos et gaines se traitent à la demande du syndic ou de l’organisme HLM. La dépense liée aux parties communes compte parmi les charges que Service-public.fr dit récupérables auprès des locataires. Pour les cas mixtes, par exemple une souris venue d’un cellier commun jusque dans une cuisine, notre article [qui paie le traitement](/blog/nuisibles-location-copropriete-qui-paie) aide à poser les bonnes questions.',
    ],
  },
  faq: [
    { q: 'Habiter près de la forêt de Sénart augmente-t-il le risque de souris ?', a: 'La proximité d’un bois amène surtout d’autres petits rongeurs, comme le mulot ou le lérot. La souris domestique, elle, recherche nos bâtiments et nos réserves. En lisière, l’important est donc d’identifier l’animal avant de traiter, puis de fermer seuils, grilles et bas de toiture.' },
    { q: 'Comment savoir si c’est un mulot ou une souris dans mon garage de Combs ?', a: 'Une photo nette de l’animal ou de ses traces est le moyen le plus fiable. Le lieu donne un autre indice : une souris domestique visite la cuisine et ses paquets, un rongeur des champs peut se contenter du garage ou de l’abri. Dans les deux cas, l’ouverture utilisée doit être refermée.' },
    { q: 'Les champs autour de Combs-la-Ville ont été moissonnés : quand faut-il vérifier la maison ?', a: 'Tout de suite après, puis une seconde fois aux premiers froids. Le premier contrôle porte sur l’extérieur : grilles, seuils, trous de câbles. Le second se fait dedans, derrière la chaudière et dans le cellier. Un piège témoin au garage entre les deux dates complète la surveillance.' },
    { q: 'Ma maison a un sous-sol total : combien de pièges faut-il ?', a: 'Le nombre dépend du trajet, pas de la surface. L’université de Californie conseille de les disposer par paires, sans dépasser 3 mètres d’écart, le long des parois où elles passent. Une zone sans crottes ni emballage rongé n’a pas à être équipée. Notre plan par zones sert justement à le déterminer.' },
    { q: 'Je suis en bord d’Yerres : que dois-je protéger en premier ?', a: 'Le cabanon et le bas de la maison côté rivière. Rangez graines et charbon de bois en hauteur, contrôlez les tuyaux qui traversent le mur et observez la berge. Un terrier dans la terre relève du rat, expliqué sur la page [rats à Combs-la-Ville](/deratisation/combs-la-ville).' },
    { q: 'Le bruit vient des combles : dois-je monter vérifier moi-même ?', a: 'Seulement si le plancher est solide et l’accès sûr. Sinon, écoutez et notez : heure, durée, endroit. Une souris fait peu de bruit et suit les parois. Des courses lourdes ou des objets qui roulent font penser à un animal plus gros. Nous vérifierons les deux côtés de l’isolant.' },
    { q: 'Une souris a rongé le câble de ma porte de garage : que faire ?', a: 'Coupez l’alimentation du moteur et ne le réarmez pas avant réparation. L’université de Californie signale que des fils rongés peuvent provoquer un incendie. Faites changer le câble par un professionnel, pendant que nous traitons le garage et bouchons l’accès, sinon le nouveau subira le même sort.' },
    { q: 'Notre résidence près de la gare a des boxes communs : qui doit nous appeler ?', a: 'Le syndic pour les circulations et les locaux communs, chaque propriétaire pour l’intérieur de son box. Rassemblez les signalements des voisins et envoyez-lui un message unique, avec photos et numéros de boxes. Si votre appartement est touché, vous pouvez nous contacter en parallèle pour votre propre logement.' },
    { q: 'Combien coûte un traitement contre les souris à Combs-la-Ville ?', a: 'Un appartement est traité **dès 120 € TTC**. Pour une maison, il faut tenir compte des niveaux, des annexes et de la fermeture des accès : le devis est gratuit. Envoyez deux vues d’ensemble et une photo des traces, puis consultez [ce que comprend le tarif](/tarifs/deratisation).' },
    { q: 'J’élève quelques poules dans mon jardin : pouvez-vous éviter le raticide ?', a: 'Oui, les pièges mécaniques et le [piège multicapture Ekomille](/services/deratisation-ecologique) permettent de travailler sans appât empoisonné. Prévenez-nous pour que le matériel soit hors d’atteinte des poules. Mettez aussi leur aliment dans un seau métallique et retirez les restes avant la nuit.' },
    { q: 'La haie de cyprès du voisin touche ma clôture : est-elle en cause ?', a: 'Elle peut servir de couvert, sans être à l’origine du problème. Commencez par votre façade, dont vous avez la maîtrise. Dégagez une bande sans végétation au pied du mur, puis proposez au voisin une taille du bas de la haie. Un dialogue calme fait gagner du temps.' },
    { q: 'Peut-on trouver des souris dans une maison récente de Combs-la-Ville ?', a: 'Oui, l’âge du bâtiment ne protège pas : un tuyau mal scellé suffit. Environ une résidence principale sur cinq a été achevée entre 2006 et 2020 dans la commune (Insee). Vérifiez le garage, l’arrivée des réseaux et l’arrière des meubles de cuisine, où les percements restent invisibles.' },
    { q: 'Que faire du nid trouvé dans la laine de verre ?', a: 'Laissez-le en place et photographiez-le. Il nous indique quel isolant est touché et par où la souris passe. Après les captures, il s’enlève avec des gants, humidifié, dans un sac fermé. La partie d’isolant souillée peut devoir être remplacée, ce que nous vous signalerons.' },
    { q: 'Les souris transmettent-elles une maladie grave ?', a: 'Elles peuvent en transmettre plusieurs, dont la leptospirose, pour laquelle Santé publique France les cite parmi les réservoirs. L’université de Californie ajoute la chorioméningite lymphocytaire. Le risque se réduit par des gestes simples ([les précautions à connaître](/blog/leptospirose-ile-de-france-risques-prevention)). En cas de fièvre après un contact, parlez-en à un médecin.' },
    { q: 'Après le traitement, comment nettoyer un sous-sol souillé ?', a: 'Travaillez mouillé, jamais à sec. Aérez une demi-heure, mettez des gants et arrosez les crottes d’eau javellisée à raison d’un volume pour neuf. Au bout de cinq minutes, ramassez avec un papier jetable et lavez le sol. C’est le protocole des CDC américains, valable aussi pour une étagère.' },
    { q: 'Un répulsif à la menthe peut-il éloigner les souris de mon cellier ?', a: 'Nous ne comptons pas dessus, car une odeur ne ferme aucun trou. Les appareils sonores ne font guère mieux : l’université de Californie parle d’une utilité très limitée ([lire notre analyse](/blog/ultrasons-anti-rongeurs-efficaces)). Mettez les denrées en boîtes et consacrez votre temps aux ouvertures.' },
    { q: 'Je pars au ski pendant le traitement : que laisser en place ?', a: 'Une cuisine sans nourriture accessible et un ou deux pièges contre les murs du garage. Videz la poubelle, fermez la porte entre sous-sol et rez-de-chaussée, et demandez à un proche de jeter un œil. Au retour, regardez d’abord les pièges, puis l’étagère basse du cellier.' },
    { q: 'Pouvez-vous venir un samedi si la situation est urgente ?', a: 'Oui, les week-ends et les soirées font partie de nos horaires. Expliquez l’urgence dès le début de l’appel, par exemple un enfant en bas âge ou un fil dénudé. Nous vous proposerons un créneau selon les tournées et nous vous dirons quoi isoler en attendant.' },
    { q: 'Traitez-vous aussi les souris dans les communes voisines de Combs-la-Ville ?', a: 'Oui, des deux côtés de la limite départementale. En [Seine-et-Marne](/souris/seine-et-marne), les voisines sont Lieusaint, Moissy-Cramayel, Brie-Comte-Robert et Évry-Grégy-sur-Yerre. En [Essonne](/souris/essonne), ce sont Quincy-sous-Sénart, Varennes-Jarcy et Tigery.' },
    { q: 'La garantie reste-t-elle valable si la souris revient par un autre endroit ?', a: 'Oui, pour les pièces traitées et pendant **un an**. Une nouvelle route est justement ce que nous cherchons lors d’un retour. Signalez-nous les travaux récents, un arbre abattu, une porte changée : ces détails expliquent parfois pourquoi un accès s’est ouvert.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CLV,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Combs-la-Ville (77380) : les sept points à connaître',
      points: [
        '**D’abord l’identité** : souris, mulot, lérot et rat ne se traitent pas pareil.',
        '**Ensuite la zone** : sous-sol, cuisine ou combles, une à la fois.',
        '**Le format des crottes** : 3 à 6 mm pour la souris domestique.',
        '**Le diamètre à boucher** : 6 mm environ, et tout ce qui dépasse.',
        '**Les mois à surveiller** : la fin de l’été après la moisson, puis les premiers froids.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ([grille](/tarifs/deratisation)).',
        '**La garantie** : un an après le traitement.',
      ],
    },
    barometre: 'Logements, pièces et statuts d’occupation : Insee, recensement de 2023. Forêt, cultures et histoire : Wikipédia. Ces données décrivent la commune, elles ne comptent ni souris ni mulots. Les mesures sur l’animal viennent d’universités américaines et d’organismes de santé. Notre approche générale est présentée sur [la page souris](/services/souris).',
    interventionNote: 'Le déroulé d’une vraie capture, plaque après plaque, est visible dans [ce chantier souris à Paris](/blog/souris-plaque-engluee-paris-11). Et si le bruit vient d’une paroi de votre maison, [les souris dans les murs](/blog/souris-dans-les-murs-cloisons) ont droit à leur propre article.',
    methodes: {
      titre: 'Combs-la-Ville : quels pièges à souris pour un sous-sol, une cuisine ou un jardin ?',
      intro: 'Dans une grande maison, un seul type de matériel couvre rarement tous les besoins. Nous composons un ensemble, zone par zone, en gardant la quantité au plus juste.',
      items: [
        { t: 'Sous-sol et garage', x: 'Pièges mécaniques par paires, contre les murs où passent les tuyaux. Ils supportent le froid et se contrôlent d’un regard depuis l’escalier.' },
        { t: 'Cuisine et cellier', x: 'Plaques engluées sous les meubles fixes, à l’abri des enfants et des animaux. La surface doit être propre et sèche pour que la colle tienne.' },
        { t: 'Combles', x: 'Peu de matériel, posé près de la trappe et des arrivées de gaines, après identification du rongeur. Un piège connecté évite de remonter chaque jour.' },
        { t: 'Local commun ou présence étendue', x: 'Appât professionnel enfermé dans un poste à clé, placé par un technicien Certibiocide. L’effet se juge après plusieurs jours, pas le lendemain.' },
        { t: 'Jardin, poulailler, abri', x: 'Piège [Ekomille](/services/deratisation-ecologique), qui capture plusieurs rongeurs sans raticide. Il complète le rangement des graines, il ne le remplace pas.' },
      ],
    },
    pourquoi: {
      titre: 'Dératiseur à Combs-la-Ville : ce qui distingue notre façon de traiter les souris',
      items: [
        { t: 'L’identification en premier', x: 'Entre bois et champs, une erreur d’espèce fait perdre du temps. Nous la prévenons par la photo et l’inspection.' },
        { t: 'Un matériel mesuré', x: 'Des pièges là où il y a des traces, rien dans les pièces saines.' },
        { t: 'La fermeture au programme', x: 'Capturer sans reboucher revient à laisser la place à la suivante. Nous faisons les deux.' },
        { t: 'Une qualification exigée', x: 'Les techniciens sont titulaires du Certibiocide pour les produits à usage professionnel.' },
        { t: 'Un devis lisible', x: 'Gratuit, il indique les zones traitées et ce que comprend la prestation.' },
        { t: 'La discrétion possible', x: 'Un véhicule sans logo peut être demandé, utile dans une petite rue ou devant un commerce.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Combs-la-Ville : préparer la maison sans faire fuir la souris',
      faire: [
        'Dégager un **passage le long des murs** du sous-sol, sans tout déplacer.',
        'Transvaser **farine, riz et graines** dans des récipients durs.',
        'Fermer la **trappe des combles** et la porte de la cave.',
        'Noter **l’heure et le lieu** de chaque bruit pendant deux nuits.',
        'Éloigner les **chaises et tas de bois** de la façade.',
      ],
      eviter: [
        'Changer les **pièges de place** chaque soir.',
        'Secouer l’**isolant des combles** pour débusquer l’animal.',
        'Verser du **grain empoisonné** dans l’abri, près des poules ou du chien.',
        'Bourrer une ouverture de **chiffons**, qui finiront dans le nid.',
        'Relâcher une souris capturée **dans un jardin voisin**.',
      ],
      note: 'Pour poser correctement un premier piège au garage, voyez [le bon emplacement en images](/blog/ou-poser-piege-a-souris). Une fois en place, n’y touchez plus que pour le contrôler.',
    },
    tarifsIntro: 'Maisons et appartements se partagent Combs-la-Ville à parts presque égales. En appartement, le traitement démarre dès 120 € TTC. En maison, le devis suit le nombre de zones à équiper et d’accès à fermer, du sous-sol aux combles. Il ne vous coûte rien et peut se préparer sur photos.',
    garantie: {
      titre: 'Une souris de retour à Combs-la-Ville : comment joue la garantie ?',
      paras: [
        'Pendant douze mois, un appel suffit. Nous reprenons le plan des zones établi au premier passage et nous cherchons ce qui a bougé. Près des champs, un nouvel animal peut se présenter chaque automne : la garantie vise à ce qu’il ne trouve plus d’entrée dans les pièces traitées.',
        'Le jardin, l’abri ouvert et la haie n’en font pas partie, puisqu’un espace extérieur ne se ferme pas. Nous vous indiquons en revanche comment les rendre moins accueillants. Conservez l’attestation : elle rappelle la date et le lieu du traitement.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et copropriétés de Combs-la-Ville : protéger un lieu de travail des souris',
      intro: 'Les zones industrielles, commerciales et les réseaux couvraient **12,1 %** de la commune en 2018 (Wikipédia). Entrepôt, boutique du centre ou bureau : le lieu change, la règle reste de traiter sans gêner l’activité.',
      items: [
        { t: 'Alimentation et restauration', x: 'Réserve, chambre à farine, arrière-boutique : l’inspection a lieu hors service. Le règlement (CE) 852/2004 demande des procédures de lutte contre les nuisibles, et notre attestation peut les accompagner.' },
        { t: 'Hôtel', x: 'La commune compte un établissement de 70 chambres selon l’Insee. Pour ce type de lieu, lingerie, cuisine et faux plafonds sont contrôlés sans fermer tous les étages.' },
        { t: 'Entrepôts et bureaux', x: 'Quais, portes sectionnelles et salles de pause concentrent notre attention. Les pièges connectés limitent les allées et venues dans les bâtiments vides le soir.' },
        { t: 'Copropriétés', x: 'Boxes, celliers et locaux à vélos sont traités à la demande du syndic, après une note aux résidents pour dégager les murs.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les souris à Combs-la-Ville : le tour de la maison en cinq arrêts',
      items: [
        { t: 'Arrêt 1 : la porte de garage', x: 'Fermez-la, accroupissez-vous, regardez les deux angles. Un joint écrasé ou grignoté doit être remplacé par un profil rigide.' },
        { t: 'Arrêt 2 : les grilles', x: 'Vide sanitaire, buanderie, chaudière : posez un maillage de 6 mm sans obstruer l’aération, indispensable à la maison.' },
        { t: 'Arrêt 3 : la toiture', x: 'Depuis le jardin, repérez une tuile déplacée ou une branche qui touche la gouttière. Faites intervenir un couvreur si nécessaire.' },
        { t: 'Arrêt 4 : l’abri', x: 'Videz-le au printemps, jetez les sacs ouverts, gardez les semences en bidon. Un abri sans nourriture perd son intérêt.' },
        { t: 'Arrêt 5 : le cellier', x: 'Une étagère basse vide et claire sert de détecteur : la première crotte s’y voit immédiatement.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Combs-la-Ville (77380) : décrire vite, isoler bien, nous appeler',
      paras: [
        'Une **urgence** se reconnaît à ses conséquences : un fil électrique attaqué, un nourrisson dans la pièce, un commerce de bouche qui doit servir. Fermez alors la porte, calez une serviette au sol, coupez le circuit douteux au tableau et gardez les animaux domestiques à l’écart. Ces quatre gestes évitent d’aggraver la situation.',
        'Appelez ensuite le **07 68 07 72 19**, en semaine comme le week-end, ou écrivez sur WhatsApp. Dites si la maison donne sur un bois, un champ ou la rivière : l’exterminateur prévoit ainsi le matériel pour la souris, mais aussi de quoi vérifier une autre piste.',
      ],
    },
    mairieNote: 'Un problème de rongeurs sur un chemin, dans un parc ou près d’un équipement public de Combs-la-Ville se signale à la mairie. Dans un pavillon, une résidence ou un commerce, c’est au propriétaire ou au gestionnaire du lieu de faire intervenir une entreprise.',
  },
}
export default fiche
