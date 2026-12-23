// Cafards à Mandres-les-Roses (94520), page écrite le 18/12/2026, relue et corrigée le 23/12/2026 (chiffres Insee RP 2023 ajoutés).
// Faits sur la ville : geo.api.gouv.fr (94047), article Wikipédia de la commune (plateau de Brie, relief, cours, ferme des
// Tours Grises, roses et serres, gare de Mandres, transports, communes limitrophes) et descriptions des photos Wikimedia.
// Logements et ménages : Insee RP 2023 (infos_caf.py). Écartés par prudence : personnalités, commerces actuels non sourcés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94047', 'Mandres-les-Roses')
const INSEE = { label: 'Insee, dossier complet, Mandres-les-Roses (94047) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Cours anciennes aux murs mitoyens, fermes de pierre, serres et pavillons avec sous-sol : à Mandres-les-Roses, le cafard que l’on croise n’est pas toujours celui des appartements. Nous identifions d’abord la blatte, sur photo, puis nous traitons la cuisine, la cave ou le regard d’où elle sort.',
  societe: {
    titre: 'Société de désinsectisation à Mandres-les-Roses (94520) : un village de cours et de serres',
    paras: [
      'Mandres-les-Roses réunit **4 922 habitants** sur **3,37 km²** (Insee), à environ 25 km au sud-est de Paris, sur le **plateau de Brie**. D’après Wikipédia, son territoire est **encore aux deux tiers rural** : le centre du village se tient vers **90 m** d’altitude, le terrain descend à **39 m** au bord de l’**Yerres** et remonte à **97 m** vers Santeny. L’Insee y compte **1 486 maisons** et **441 appartements** en 2023. Le bâti, ce sont donc surtout des **maisons**, avec des **cours** partagées, des **caves**, des **granges** et des serres : la recherche d’un nid de blattes ne s’y mène pas comme dans une tour.',
      'Notre **société de désinsectisation** commence donc par trier. Un petit insecte brun clair qui file sous le lave-vaisselle est une **blatte germanique**, arrivée avec un carton, un appareil d’occasion ou des courses. Un gros insecte noir et lent, croisé le soir dans le sous-sol ou près d’une bonde, est plutôt une **blatte orientale**, qui remonte des canalisations et des caves. Le traitement n’a ni le même point de départ ni les mêmes produits.',
      'Depuis notre base de **Saint-Maurice**, nous montons sur le plateau briard tous les jours de la semaine, dimanche compris, et une visite en soirée coûte le prix d’une visite en journée. Sur la commune, nous intervenons aussi contre d’autres nuisibles : [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses), [souris à Mandres-les-Roses](/souris/mandres-les-roses), [fourmis à Mandres-les-Roses](/fourmis/mandres-les-roses), [punaises de lit à Mandres-les-Roses](/punaises-de-lit/mandres-les-roses) et [toutes nos interventions dans la commune](/zones/val-de-marne/mandres-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '76,7 %', texte: 'des logements de Mandres-les-Roses sont des maisons en 2023 (1 486 sur 1 936, Insee). Pour nous, cela veut dire une visite qui va du sous-sol à la salle d’eau de l’étage, et pas seulement une cuisine à regarder.', source: INSEE },
    { valeur: '9,6 %', texte: 'des résidences principales mandrionnes datent d’avant 1919 (173 sur 1 804, Insee 2023). Une maison ancienne n’a pas forcément des cafards, mais ses caves et ses tuyaux repris au fil du temps demandent un contrôle plus long.', source: INSEE },
    { valeur: '18 à 29 mm', texte: 'pour la blatte orientale adulte, sombre et luisante, qui ne sait pas voler : dans une maison de Mandres, cherchez-la près des regards, des bondes et des vieilles canalisations.', source: WIKI_ORIENTALE },
    { valeur: '15 °C', texte: 'en dessous de cette température, d’après l’université Rutgers, les nymphes de blatte germanique n’achèvent plus leur croissance. Le chauffage d’une maison mandrionne les en protège ; l’abri de jardin glacial, non.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Mandres-les-Roses : cinq secteurs, cinq façons de chercher',
    intro: 'Des **cours** du vieux village aux **serres** du chemin d’Yerres-à-Brie, des bâtiments de la **ferme de Monsieur** aux pavillons et au **coteau de l’Yerres**, Mandres change plusieurs fois de visage en peu de distance. Le technicien n’ouvre pas les mêmes placards selon le secteur : voici où il regarde.',
    zones: [
      {
        nom: 'Les cours du vieux village',
        texte: 'Le vieux Mandres s’est organisé en **cours** : d’après Wikipédia, des travées où se regroupaient les maisons des colons, bordées de jardins cultivés. Aujourd’hui encore, plusieurs maisons partagent un passage, des murs mitoyens, et parfois des **évacuations**. Logée dans un regard commun, une seule colonie de blattes orientales peut concerner plusieurs maisons. Quand un riverain d’une cour nous appelle, nous demandons si les voisins de la cour voient aussi des insectes : traiter ensemble évite les allers-retours.',
        photo: photoVille('mandres-les-roses', 'cour-ormois.jpg', 'La cour de l’Ormois, ruelle pavée entre maisons anciennes à Mandres-les-Roses', 'La **cour de l’Ormois** : quand les maisons se touchent, les cafards des caves peuvent circuler par des évacuations communes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Ormois_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La ferme de Monsieur et le centre',
        texte: 'Édifiée vers 1145, la **ferme des Tours Grises**, dite **ferme de Monsieur**, a donné son nom aux bâtiments où s’est installée la municipalité, et l’école maternelle de la Ferme-de-Monsieur en porte le nom. Autour, le centre garde ses maisons de pierre. Dans ce bâti épais, ce sont les **pièces d’eau en rez-de-chaussée** et les **caves** qui nous intéressent : un siphon de buanderie qui sèche, un trou autour d’un tuyau, et la blatte orientale entre sans bruit.',
        photo: photoVille('mandres-les-roses', 'ferme-de-monsieur.jpg', 'Les bâtiments en pierre de la ferme de Monsieur à Mandres-les-Roses', 'La **ferme de Monsieur** : dans les murs de pierre anciens, les cafards sombres suivent les passages de tuyaux plutôt que les plinthes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Monsieur_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_2.jpg'),
      },
      {
        nom: 'Les serres du chemin d’Yerres-à-Brie',
        texte: 'La rose a fait la réputation de la commune : culture en plein champ à partir des années 1860, puis **serres vitrées et chauffées** dans les années 1930, selon Wikipédia. Le long du chemin d’Yerres-à-Brie, champs et serres se font face. Une serre chauffée, un local technique ou un bureau d’exploitation réunissent chaleur, eau et matières organiques : ce que cherche une blatte. Pour un bureau ou un local du personnel, l’exploitant reçoit un calendrier de visites et une attestation écrite.',
        photo: photoVille('mandres-les-roses', 'derat-chemin-d-yerres-a-brie.jpg', 'Chemin d’Yerres-à-Brie entre un champ de céréales et des serres à Mandres-les-Roses', 'Le **chemin d’Yerres-à-Brie**, entre champ et serres : dans un local chauffé et humide, une colonie de blattes passe l’hiver à l’abri.', 'Chabe01 (tags et promeneurs floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Yerres_Brie_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Les pavillons et leurs jardins',
        texte: 'Sur d’anciennes terres de culture, la commune a vu naître deux lotissements à vocation horticole et maraîchère, **Rosebrie** et **Roseval** (Wikipédia), et d’autres rues de pavillons comme l’allée des Cerisiers. Dans une maison individuelle, la cuisine équipée reste la première cible de la blatte germanique, mais le **sous-sol**, la chaufferie et le **vide sanitaire** comptent autant : nous les inspectons à la lampe avant de poser le moindre gel.',
        photo: photoVille('mandres-les-roses', 'allee-des-cerisiers.jpg', 'L’allée des Cerisiers à Mandres-les-Roses, entre pavillons et jardins', 'L’**allée des Cerisiers**, entre pavillons et jardins : chez soi, la blatte germanique se loge sous l’évier et derrière l’électroménager.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Cerisiers_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le coteau de l’Yerres et les sentiers des sources',
        texte: 'Au Moyen Âge, des ermites mettaient déjà en valeur le **coteau de l’Yerres** et la **plaine des Vinots**. Le terrain y descend vers la rivière, côté Essonne, et les sentiers des sources filent entre haies et talus. En bas de pente, une maison peut recevoir plus d’humidité : caves fraîches, regards, réseaux d’eaux pluviales. Caves, égouts et canalisations sont justement le domaine de la blatte orientale : c’est là que le technicien commence.',
        photo: photoVille('mandres-les-roses', 'chemin-des-sources.jpg', 'Chemin des Sources-Saint-Thibault à Mandres-les-Roses, entre une haie et un talus enherbé', 'Le **chemin des Sources-Saint-Thibault**, vers le coteau : en bas de pente, une cave humide se vérifie avant la cuisine quand l’insecte est gros et sombre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Sources_Saint_Thibault_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Mandres-les-Roses ? Les 4 photos à comparer',
    intro: 'Dans un village de maisons comme Mandres, les deux espèces sont possibles. Les confondre fait perdre du temps : l’une se traite dans la cuisine, l’autre dans la cave et les évacuations. Voici quatre images pour vous repérer ; au moindre doute, une photo par WhatsApp tranche.',
    items: [
      {
        nom: 'La blatte germanique, la petite claire des cuisines',
        texte: 'Longue de **13 à 16 mm**, de couleur brun clair, on la reconnaît aux **deux bandes sombres** qui barrent l’avant de son corps, juste derrière la tête. Elle vit à l’intérieur des bâtiments et reste au chaud : moteur du réfrigérateur, dessous du lave-vaisselle, charnières des meubles hauts. Un carton ou un appareil récupéré peut suffire à l’amener jusqu’à votre cuisine.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte, petite et claire : l’insecte que l’on surprend la nuit près de l’évier en allumant la lumière.' },
      },
      {
        nom: 'La blatte orientale, l’habitante des caves mandrionnes',
        texte: 'De **18 à 29 mm**, brun très foncé et luisante, elle marche sans se presser et **ne vole pas**. Son domaine : **caves**, **égouts**, regards et vieilles conduites ; elle en sort par une bonde à sec ou une fissure au ras d’un tuyau. Dans les cours anciennes et en bas du coteau, c’est à elle qu’il faut penser devant un gros insecte noir au rez-de-chaussée ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Adultes noirs et jeunes roussâtres de **blatte orientale** : l’espèce des caves, des regards et des conduites.' },
      },
      {
        nom: 'L’oothèque, la capsule qui trahit une colonie',
        texte: 'Petit étui brun, allongé comme un grain de riz soufflé. Chez la germanique, il fait **environ 6 mm**, abrite **une trentaine d’œufs** et reste accroché à la mère presque jusqu’à l’éclosion. L’orientale abandonne le sien (**12 à 18 œufs**) à côté d’une source de nourriture : dans une cave, sous un sac de croquettes ou derrière un bocal ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: '**Oothèque** au bout de l’abdomen d’une germanique : à l’éclosion, une trentaine de petits.' },
      },
      {
        nom: 'Les jeunes, sombres et sans ailes',
        texte: 'À la sortie de l’œuf, **3 mm environ**, une couleur sombre, aucune aile. Dans une maison entourée de jardin, on les confond facilement avec des fourmis ou de petits coléoptères. Si vous en voyez de plusieurs tailles dans la même cuisine, la colonie se reproduit déjà chez vous : c’est le moment d’appeler, pas d’attendre l’hiver.',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques** : minuscules, sans ailes, que l’on peut confondre avec des insectes du jardin.' },
      },
    ],
  },
  local: {
    titre: 'Mandres-les-Roses au quotidien : caves, cours partagées et maisons chauffées',
    paras: [
      'Dans une maison de Mandres, l’hiver ne fait pas fuir les blattes germaniques : selon l’université Rutgers, elles ne bloquent leur développement que **sous 15 °C**, et une cuisine chauffée reste bien au-dessus. Un garage ou un abri de jardin froid leur convient mal. C’est pourquoi nous concentrons le traitement sur les pièces chaudes et humides, et vous expliquons comment le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) rend le contrôle indispensable.',
      'Les **cours** du vieux village posent une question que l’on ne rencontre pas dans un lotissement : à qui appartient le regard d’où sortent les insectes ? Quand un réseau d’évacuation est partagé, une seule maison traitée ne suffit pas. Nous notons sur l’attestation les points d’entrée trouvés (regard, siphon, fissure de dallage) pour que les voisins de la cour puissent décider ensemble.',
      'La commune vit aussi au rythme des jardins, des serres et des bâtiments agricoles. Les blattes ne viennent pas des champs, mais elles peuvent profiter des **locaux chauffés** et des réserves : chaufferie d’une ferme, réserve d’un commerce du centre, local de stockage. Pour tous ces lieux, la règle est la même : chercher l’endroit chaud et humide où elles passent la journée, puis traiter là, pas au hasard.',
      'Mandres est desservie par des lignes de bus vers Créteil, Boissy-Saint-Léger et Brunoy (Wikipédia), et l’ancienne voie du « train des roses » est devenue un chemin pour piétons et cyclistes, la Végétale. Les cafards ne voyagent pas sur les promeneurs : ils arrivent avec les **cartons**, les meubles et l’électroménager. Avant de brancher un frigo de seconde main, passez une lampe derrière sa grille arrière : le moteur y offre une cachette tiède.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Mandres-les-Roses (94520) : notre méthode en 4 temps',
    etapes: [
      { t: 'Identifier sur photo', x: 'Un cliché de l’insecte, de ses petites crottes noires ou d’une capsule nous dit tout de suite quelle blatte vous héberge. Vous connaissez le tarif avant notre arrivée : **dès 120 € TTC** pour un T1 ou un T2, et sur devis gratuit pour une maison entière, une cour ou un local ([nos tarifs cafards](/tarifs/cafards)).' },
      { t: 'Faire le tour de la maison', x: 'Cuisine, salle de bains, buanderie, puis **sous-sol**, chaufferie, **cave** et regards accessibles. Dans une maison de cour, nous regardons aussi où passent les évacuations partagées. Lampe et miroir permettent de voir derrière les plinthes et sous les meubles sans tout démonter.' },
      { t: 'Traiter selon l’espèce', x: 'Contre la blatte germanique, **gel appât** professionnel déposé goutte à goutte sur ses trajets, renforcé si besoin par un insecticide professionnel pulvérisé avec précision par un technicien **Certibiocide**. Contre l’orientale, nous agissons à la cave, sur les bondes et autour des tuyaux qui traversent les murs. La **vapeur sèche** sert dans les recoins où l’on veut éviter tout produit.' },
      { t: 'Fermer, contrôler, garantir', x: 'Nous indiquons les trous à boucher et les siphons à remettre en eau. Les œufs qui éclosent après la première visite justifient un contrôle, organisé selon ce que prévoit le devis. Vous gardez une **garantie 1 an** et une attestation écrite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Mandres-les-Roses (94520) : cinq exemples types au village',
    cas: [
      { t: 'Des cafards noirs dans le sous-sol d’un pavillon', x: 'Imaginons un ou deux gros insectes par semaine près de la chaudière ou de l’évacuation de la machine à laver. La **blatte orientale**, montée par une bonde de sol sèche, est la première piste. Nous traitons le sous-sol et les évacuations, puis indiquons les trous à combler autour des tuyaux.' },
      { t: 'Une maison de cour où les voisins en voient aussi', x: 'Exemple : deux ou trois maisons d’une même cour voient des insectes en même temps. Le foyer peut se trouver dans un **regard commun** ou une vieille canalisation. Nous traitons les logements qui le souhaitent et montrons le point d’entrée sur l’attestation, pour que la cour s’organise.' },
      { t: 'La cuisine envahie après un achat d’occasion', x: 'Un réfrigérateur ou un four récupéré, et trois semaines plus tard des petites blattes claires partout autour. La colonie a pu voyager dans le **moteur** ou l’isolant de l’appareil. Gel ciblé, nettoyage de la zone, et conseils pour ne pas déplacer l’appareil vers une autre pièce.' },
      { t: 'Un local chauffé d’exploitation horticole', x: 'Bureau, vestiaire ou local technique d’une exploitation : chaleur, eau et allées et venues. L’**exterminateur** intervient en dehors des heures de travail, avec un plan de passages et une attestation à conserver. Une serre de culture, elle, demande un avis au cas par cas.' },
      { t: 'Le commerce de bouche du centre', x: 'Boulangerie, épicerie ou traiteur : le règlement européen sur l’hygiène des denrées impose des procédures contre les nuisibles. Nous intervenons hors ouverture, sous les vitrines réfrigérées et derrière les fours, et laissons un registre à jour ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Mandres-les-Roses : qui règle le traitement ?',
    paras: [
      'En 2023, **72,6 %** des résidences principales de Mandres sont occupées par leur propriétaire (Insee) : le **propriétaire occupant** paie lui-même le traitement de sa maison. Les choses changent pour un logement loué. Le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le logement loué doit être **exempt de toute infestation d’espèces nuisibles et parasites**. Un locataire qui découvre des blattes dans les premières semaines peut donc, en principe, se tourner vers son propriétaire.',
      'Plus tard dans le bail, une infestation limitée à votre logement, née par exemple d’un appareil ou de cartons que vous avez apportés, peut rester à vos frais. Dans une **petite copropriété** ou une maison divisée en appartements, caves et réseaux communs relèvent du syndic ou de l’ensemble des copropriétaires ; selon service-public.fr, désinsectiser ces parties communes est une dépense que le bailleur peut **récupérer dans les charges**.',
      'Dans les **cours** du vieux village, où plusieurs propriétaires partagent parfois un regard ou une descente, il n’y a pas toujours de syndic. Le plus simple est de s’entendre entre voisins sur un traitement commun. Notre attestation décrit les pièces traitées et le point d’entrée trouvé : c’est une base de discussion. Locataire ou voisin, commencez par un écrit daté ; en cas de désaccord, l’**ADIL** renseigne, et un **conciliateur de justice** aide à s’entendre sans trancher.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des cafards à Mandres-les-Roses ?', a: 'Comptez **120 € TTC** minimum pour un T1 ou un T2. Pour une maison avec sous-sol, une maison de cour ou un local professionnel, le devis est gratuit et vous est envoyé avant tout déplacement, sur photo ou après un appel ([nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'Une urgence un dimanche soir à Mandres-les-Roses : venez-vous ?', a: 'Oui : aucun jour n’est exclu, et le tarif du soir ou du week-end reste celui de la semaine. Le créneau vous est proposé au moment de l’appel. Pour une boutique, le technicien s’organise pour passer quand le rideau est baissé.' },
    { q: 'Je vis dans une cour du vieux Mandres : d’où vient ce retour des cafards ?', a: 'Les maisons d’une cour peuvent partager des murs, des caves voisines et des évacuations. Une colonie logée dans un regard commun ressort alors chez plusieurs voisins. Il faut traiter les logements concernés et le point d’entrée, et le mieux est de le faire en même temps que les voisins.' },
    { q: 'J’ai un gros cafard noir dans mon sous-sol : est-ce grave ?', a: 'Pas forcément, mais il faut chercher d’où il vient. Gros, noir et lent, il fait penser à une **blatte orientale** montée des conduites ou d’une cave voisine. Versez de l’eau dans les bondes oubliées, comblez les jours autour des tuyaux, puis montrez-nous l’insecte en photo : le traitement visera d’abord la cave et les évacuations.' },
    { q: 'Les serres et les champs autour du village attirent-ils les cafards ?', a: 'Pas directement : les blattes ne vivent pas en plein champ. Elles cherchent des lieux chauffés et humides, comme une serre chauffée, un local technique ou une chaufferie. Ce sont ces bâtiments qu’il faut surveiller, pas les cultures.' },
    { q: 'Traitez-vous les locaux des exploitations horticoles de Mandres ?', a: 'Oui pour les bureaux, les vestiaires et les locaux du personnel. Le passage se cale quand les équipes ne sont pas là ; vous recevez un plan de visites et une attestation. Pour une serre en culture, montrez-nous d’abord l’insecte et le lieu en photo : nous vous dirons si nous pouvons intervenir.' },
    { q: 'Ma maison est en bas du coteau de l’Yerres : y a-t-il plus de cafards ?', a: 'Aucun chiffre ne permet de l’affirmer. Une cave fraîche et humide peut en revanche convenir à la blatte orientale, où que se trouve la maison. Surveillez les bondes de sol, les regards et les soupiraux, surtout après de fortes pluies.' },
    { q: 'Les maisons de pierre du centre sont-elles plus exposées ?', a: 'Pas du seul fait de leur âge. Elles peuvent avoir une cave, des passages de tuyaux refaits plusieurs fois et des murs épais où un insecte se glisse. Des trous rebouchés et des siphons en eau réduisent déjà les accès.' },
    { q: 'Un commerce du centre de Mandres doit-il avoir un plan contre les nuisibles ?', a: 'Oui, dès qu’il manipule des aliments : le règlement (CE) n° 852/2004 oblige les professionnels de l’alimentaire à prévoir des procédures contre les nuisibles. Nous rédigeons ce plan avec vous et laissons les justificatifs à montrer à l’inspecteur.' },
    { q: 'Faut-il sortir de la maison pendant le traitement des cafards ?', a: 'Non si seul le gel est utilisé, car les gouttes sont placées là où ni enfants ni animaux n’accèdent. En cas de pulvérisation, quittez les pièces traitées quelques heures et ouvrez grand les fenêtres en revenant, d’autant plus avec un nourrisson ou un chat. La durée exacte dépend du produit, et le technicien vous la donne.' },
    { q: 'Au bout de combien de jours les cafards disparaissent-ils ?', a: 'Il faut **une semaine au moins** pour qu’un gel appât fasse nettement baisser leur nombre, d’après l’université de Californie, et deux à trois semaines pour un bilan. Des blattes visibles juste après notre passage ne signifient pas un échec : attirées par le gel, elles sortent avant de mourir.' },
    { q: 'Un fumigène en attendant le technicien, bonne idée ?', a: 'Non : la fumée chasse les blattes au fond des murs ou au sous-sol, et le gel posé ensuite les attire moins. Un fumigène déjà lancé n’est pas grave, mais signalez-le pour que le traitement en tienne compte ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Un cafard sur le plan de travail, est-ce mauvais pour la santé ?', a: 'Cela peut l’être. Un insecte qui sort d’un regard puis traverse la cuisine peut y laisser des salissures, et les blattes portent des **allergènes** capables d’aggraver un asthme (Wikipédia). Nettoyez la surface, rangez les aliments et faites traiter.' },
    { q: 'Peut-on traiter sans insecticide chez soi ?', a: 'En partie : la **vapeur sèche** tue insectes et œufs partout où la buse peut passer (joints, arrière de cuisinière, bas de meubles). Une colonie retranchée dans un moteur ou au fond d’une cave peut lui échapper ; dans ce cas, nous vous expliquons pourquoi un gel devient utile.' },
    { q: 'Comment préparer ma maison avant l’intervention ?', a: 'Videz le dessous de l’évier, dégagez l’accès au sous-sol et à la chaufferie, rangez la nourriture dans des boîtes fermées et ne pulvérisez aucun produit dans les jours qui précèdent. Évitez aussi de lessiver les plinthes la veille.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Douze mois durant, un retour de blattes dans une pièce traitée nous fait revenir pour voir et traiter de nouveau. En échange, on vous demande de garder les bondes en eau, les aliments à l’abri, de ne rien vaporiser sur le gel, et de nous appeler dès les premiers signes.' },
    { q: 'Je trouve des petits insectes sombres près de la porte du jardin : sont-ce des cafards ?', a: 'Pas forcément. En bordure de jardin et de champs, des insectes sombres peuvent entrer par une porte-fenêtre sans être des blattes. Une photo permet de trancher en quelques minutes ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Les cafards passent-ils par les canalisations de la salle de bains ?', a: 'La blatte orientale, oui : elle remonte par une bonde qui a séché ou par un trou autour d’un tuyau. Une fois par semaine, un seau d’eau dans les évacuations délaissées ; pour les bondes de sol qui ne servent jamais, un bouchon ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    { q: 'Et dans les communes qui touchent Mandres-les-Roses ?', a: 'Oui : nous traitons aussi les blattes à [Santeny](/cafards/santeny), à [Périgny](/cafards/perigny) et à [Villecresnes](/cafards/villecresnes), communes limitrophes, et partout ailleurs dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Par où commencer pour un devis à Mandres-les-Roses ?', a: 'Une photo envoyée sur WhatsApp, ou un appel au **07 68 07 72 19**. À partir de là, nous nommons l’espèce, estimons l’ampleur et vous écrivons un prix. Rien à payer pour ce devis, et aucune obligation d’accepter.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Mandres-les-Roses', 'plateau de Brie, relief, cours, ferme des Tours Grises, roses et serres, Rosebrie et Roseval, transports, communes limitrophes'),
    wiki('Gare de Mandres', 'ouverte en 1876, fermée en 1953, train des roses, voie verte'),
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
      titre: 'Traitement des cafards à Mandres-les-Roses (94520) : 7 points à retenir',
      points: [
        '**Prix annoncé avant de venir** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour une maison, une cour ou un local ([nos tarifs](/tarifs/cafards)).',
        '**Deux blattes, deux traitements** : la germanique dans la cuisine, l’orientale dans la cave, le sous-sol et les évacuations.',
        '**Les cours anciennes** peuvent partager regards et canalisations : mieux vaut alors un traitement concerté entre voisins.',
        '**Gel appât** d’abord, **pulvérisation ciblée** si nécessaire, **vapeur sèche** sans produit dans les recoins.',
        '**Siphons en eau et trous bouchés** : une étape clé contre la blatte orientale.',
        '**Garantie 1 an** et attestation pour un bailleur, un syndic ou un contrôle d’hygiène.',
        '**7 jours sur 7**, soirs et week-ends au même tarif, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des blattes, nombre d’œufs, délai d’action du gel, seuil de 15 °C : chaque chiffre de cette page vient d’une source publique (universités, Wikipédia, textes officiels), et ceux du logement viennent de l’Insee. Pour tout comprendre sur ces insectes, voyez notre page [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Vous ne savez pas si l’insecte du sous-sol est une blatte ? Comparez avec notre article sur le [cafard noir dans la maison](/blog/cafard-noir-maison) ou envoyez une photo : la réponse est rapide.',
    methodes: {
      titre: 'Gel, pulvérisation, vapeur : quel traitement des cafards à Mandres-les-Roses ?',
      intro: 'Une cuisine de pavillon, une cave de maison de cour et le local chauffé d’une exploitation ne demandent pas la même chose. Le choix se fait sur place, avec vous, selon l’espèce et l’endroit.',
      items: [
        { t: 'Le gel appât', x: 'Déposé en petits points là où passent les blattes germaniques, il est consommé puis rapporté dans les cachettes, où il agit sur les autres insectes. L’université de Californie le juge plus efficace que les pulvérisations ; il demande seulement un peu de patience.' },
        { t: 'La pulvérisation ciblée', x: 'Réservée aux infestations installées et aux caves où vit la blatte orientale : un insecticide professionnel à effet rémanent, appliqué par un technicien **Certibiocide** dans les fissures, les passages de tuyaux et les bas de murs, jamais sur les surfaces alimentaires.' },
        { t: 'La vapeur sèche', x: 'Très chaude et peu mouillante, elle détruit insectes et capsules d’œufs dans les joints de carrelage, derrière la plaque de cuisson et sous les meubles, sans aucun produit. Utile près de la nourriture.' },
        { t: 'Le colmatage et les siphons', x: 'Contre la blatte orientale, c’est une étape à ne pas sauter : bondes remises en eau ou bouchées, trous autour des tuyaux comblés, soupiraux grillagés. Nous vous montrons les points à reprendre.' },
        { t: 'Les produits à éviter', x: 'Bombes et fumigènes vendus en magasin déplacent le problème au lieu de le régler : les blattes fuient dans les murs ou au sous-sol, puis reviennent. Ils gênent aussi l’action du gel.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Mandres-les-Roses',
      items: [
        { t: 'Le bon insecte identifié', x: 'Germanique ou orientale : nous le savons dès la photo, et le traitement en découle.' },
        { t: 'La maison entière', x: 'Cuisine, salle d’eau, sous-sol, cave et regards : nous suivons le chemin des blattes jusqu’à leur entrée.' },
        { t: 'Un prix clair', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit et écrit pour tout le reste, avant le déplacement.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits autorisés, posés hors de portée des enfants et des animaux.' },
        { t: 'Une attestation précise', x: 'Pièces traitées, points d’entrée, conseils : utile entre voisins de cour comme pour un bailleur.' },
        { t: 'Le même tarif le week-end', x: 'Soirs, samedis et dimanches sans supplément, depuis notre base de Saint-Maurice.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Mandres-les-Roses : ce qu’il faut faire',
      faire: [
        'Remettre de l’**eau dans les siphons** peu utilisés (buanderie, douche du sous-sol).',
        'Mettre **farine, céréales et croquettes** dans des boîtes hermétiques.',
        'Laisser l’**évier sec** et sans vaisselle le soir.',
        'Dégager l’accès au **sous-sol**, à la chaufferie et sous l’évier.',
        'Photographier un **insecte**, des déjections ou une capsule d’œufs.',
      ],
      eviter: [
        'Les **fumigènes** et bombes, qui dispersent les blattes.',
        'Déménager un **appareil infesté** dans le garage ou une autre pièce.',
        'Lessiver les **plinthes** juste avant notre passage.',
        'Laisser la **gamelle** de l’animal pleine toute la nuit.',
        'Croire que l’**hiver** réglera le problème dans une maison chauffée.',
      ],
      note: 'Une capsule brune trouvée dans un placard ? Voici comment la reconnaître : [œufs de cafards et oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    },
    tarifsIntro: 'À Mandres-les-Roses, le prix tient compte de l’espèce, du nombre de pièces et des annexes à traiter (sous-sol, cave, local). Il est fixé sur photo ou par téléphone, avant le déplacement.',
    garantie: {
      titre: 'Les cafards reviennent à Mandres-les-Roses ? Notre garantie',
      paras: [
        'Un retour de blattes s’explique, et nous cherchons pourquoi. Dans une maison de cour, on pense à un **regard partagé** ou un voisin non traité ; dans un pavillon, une bonde de sous-sol restée sèche ou un nouvel appareil d’occasion ; ailleurs, des œufs éclos après le passage ou un aérosol pulvérisé sur le gel.',
        'Pendant **un an**, si des cafards réapparaissent dans les pièces traitées, nous revenons, cherchons la cause et retraitons. Quand l’origine se trouve hors de chez vous, notre constat écrit vous aide à en parler avec le voisin ou le propriétaire concerné.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et bailleurs de Mandres-les-Roses : un suivi contre les cafards',
      intro: 'Pour tout établissement qui stocke ou manipule des denrées, le règlement européen sur l’hygiène alimentaire exige des procédures de lutte contre les nuisibles. Nous les mettons en place à l’échelle d’un village.',
      items: [
        { t: 'Commerces de bouche', x: 'Boulangerie, épicerie, traiteur : réserve, vitrines réfrigérées et fours contrôlés, passages hors ouverture, registre tenu à jour.' },
        { t: 'Bureaux et locaux du personnel', x: 'Coin repas, vestiaire, bureau d’exploitation : passages calés hors des heures de travail et attestation.' },
        { t: 'Restauration', x: 'Plonge, cuisson et chambre froide : traitement hors service, suivi régulier et documents prêts pour un contrôle.' },
        { t: 'Propriétaires bailleurs', x: 'Maison louée ou logement dans une cour : traitement entre deux locations, attestation pour le dossier.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder la maison sans cafards à Mandres-les-Roses',
      items: [
        { t: 'Les évacuations', x: 'Un verre d’eau chaque semaine dans les siphons du sous-sol et de la buanderie empêche la blatte orientale de remonter.' },
        { t: 'Les passages de tuyaux', x: 'Comblez au mastic les trous autour des arrivées d’eau et des évacuations, en cuisine comme à la cave.' },
        { t: 'Les réserves', x: 'Boîtes fermées pour les aliments, sacs de croquettes rangés, rien à même le sol de la cave.' },
        { t: 'L’occasion', x: 'Inspectez tout appareil ou meuble de cuisine récupéré avant de l’installer, moteur et dessous compris.' },
        { t: 'Le suivi', x: 'Un piège collant près de l’évier et un au sous-sol vous alertent dès le premier insecte.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Mandres-les-Roses (94520) : un exterminateur 7 jours sur 7',
      paras: [
        'Des cafards qui sortent en plein jour dans la cuisine, une remontée de blattes noires au sous-sol après un orage, un commerce à la veille d’une inspection : ce sont des **urgences**, et nous les traitons en priorité, 7 jours sur 7.',
        'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp : vous recevez le prix et un créneau. Notre technicien part de Saint-Maurice avec le gel, le pulvérisateur et l’appareil à vapeur, pour traiter dès la première visite.',
      ],
    },
    mairieNote: 'À Mandres-les-Roses, des cafards dans une maison regardent son occupant ou son propriétaire ; si un problème d’hygiène touche plusieurs maisons d’une cour ou un bâtiment laissé à l’abandon, la mairie peut être saisie au titre de la salubrité publique.',
  },
}
export default fiche
