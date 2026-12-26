// Mites à Argenteuil (25/12/2026). Angle : une journée à la maison, de l’aube à la nuit. Chaque moment (petit déjeuner, déjeuner, goûter, dîner, coucher) passe devant une réserve ; dans la ville où les peintres suivaient la lumière, on regarde le même placard à plusieurs heures.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/argenteuil.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95018', 'Argenteuil')
const INSEE = { label: 'Insee, comparateur de territoires, Argenteuil (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95018' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le matin, un ver dans le muesli. À midi, des fils dans la semoule. Le soir, un papillon devant la lampe, et au moment de se coucher, un trou dans le gilet. À Argenteuil, une journée ordinaire passe devant toutes les réserves où vivent les mites. Suivons-la heure par heure pour trouver la vôtre, puis la traiter.',
  societe: {
    titre: 'Société de désinsectisation à Argenteuil (95100) : les mites, du petit déjeuner au coucher',
    paras: [
      'Au XIXe siècle, des peintres posaient leur chevalet au bord de la Seine, à Argenteuil, pour saisir la lumière du fleuve. Ils savaient qu’un même lieu change d’aspect avec l’heure. Une cuisine aussi. À huit heures, on ouvre les céréales ; à treize, le riz ; à dix-sept, le chocolat. Chaque geste donne une occasion de voir ce que les **mites** préfèrent garder pour elles. Notre **société de désinsectisation** s’appuie sur cette routine : racontez-nous votre journée, nous saurons où commencer.',
      'Deux insectes se partagent les vingt-quatre heures. La **mite alimentaire** occupe les denrées sèches, et ses papillons se montrent dans la cuisine. La **mite des vêtements**, elle, fuit la clarté : on ne la croise guère qu’en dérangeant un manteau ou un tapis. Avec **106 130 habitants** sur **17,39 km²** (Insee), Argenteuil est la commune la plus peuplée du Val-d’Oise, et l’on y trouve aussi bien des tours que des maisons à grenier. La journée est la même partout, les cachettes non.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, tous les jours de la semaine, sans supplément le soir ni le dimanche. Vous croisez autre chose qu’un papillon ? Des crottes sombres dans un tiroir orientent vers la [dératisation à Argenteuil](/deratisation/argenteuil), et des boutons au réveil vers les [punaises de lit à Argenteuil](/punaises-de-lit/argenteuil).',
    ],
  },
  chiffres: [
    { valeur: '106 130', texte: 'habitants à Argenteuil sur 17,39 km², soit 6 103 par km² : cela fait des dizaines de milliers de cuisines où l’on ouvre un paquet chaque matin.', source: GEO },
    { valeur: '50,3 %', texte: 'des ménages argenteuillais occupaient leur logement depuis dix ans ou plus en 2023 : en dix ans, un fond de placard a le temps de se faire oublier.', source: INSEE },
    { valeur: '20 °C', texte: 'environ, c’est la température dont la mite alimentaire a besoin pour donner des papillons. Un logement chauffé la lui offre à toute heure et en toute saison.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements, déposés sur la laine ou les plumes : de quoi abîmer un pull pendant que l’on vit à côté sans rien voir.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Argenteuil : cinq secteurs, cinq moments de la journée',
    intro: 'Wikipédia distingue six quartiers dans la commune. Nous en avons retenu cinq visages et, pour chacun, l’heure où le type de logement a le plus de choses à montrer. C’est une façon de lire la ville, pas une règle : une maison peut avoir le problème d’un appartement, et inversement.',
    zones: [
      {
        nom: 'Sept heures, dans le centre-ville',
        texte: 'Immeubles anciens, commerces en pied de façade, appartements refaits au fil des ans : dans le **centre**, la cuisine peut être étroite et le placard profond. C’est au **petit déjeuner** que l’on y découvre l’intrus, parce que l’on sort ensemble les céréales, le café, le thé et le cacao, quatre produits que la mite alimentaire sait coloniser. Versez le contenu du paquet dans une assiette claire avant de le servir. Des grains collés par un fil de soie sont un signe plus sûr qu’un papillon de passage.',
        photo: photoVille('argenteuil', 'hotel-de-ville.jpg', 'L’hôtel de ville d’Argenteuil, façade claire à hublots, verrière et escalier entre deux bassins', 'L’**hôtel de ville d’Argenteuil** : dans les appartements du centre, le petit déjeuner est un bon moment pour contrôler les céréales.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Argenteuil_(FR95)_-_2023-11-11_-_1.jpg'),
      },
      {
        nom: 'Midi, au Val d’Argent',
        texte: 'Tracé en **1961**, bâti de **1965 à 1976**, le **Val d’Argent** compte parmi les plus grands ensembles de France selon Wikipédia. Des cuisines s’y superposent d’un étage à l’autre. À l’heure du **déjeuner**, on puise dans les réserves de fond : riz, pâtes, semoule, lentilles. Si vous achetez en grand format, le sac reste ouvert des semaines, et c’est ce temps-là qui compte. Nous vérifions d’abord votre stock, puis les gaines et la porte palière, car un papillon peut aussi arriver d’un logement voisin.',
        photo: photoVille('argenteuil', 'cite-des-roses.jpg', 'Allée en pente entre des pavillons à toits de tuiles, portails noirs et boîtes aux lettres, cité des Roses à Argenteuil', 'La **cité des Roses**, au Val d’Argent Sud : en maison comme en tour, un sac de riz ouvert longtemps donne aux mites le temps de s’installer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Roses_-_Argenteuil_(FR95)_-_2024-04-11_-_2.jpg'),
      },
      {
        nom: 'L’heure du goûter, sur la butte d’Orgemont',
        texte: 'La tour du **moulin d’Orgemont** se dresse à **148 mètres**, au-dessus de maisons ouvrières et de cités-jardins. Un moulin rappelle que tout commence par le grain, et l’université du Kentucky note que la mite alimentaire préfère justement les **farines grossières**. Au **goûter**, ce sont le chocolat, les fruits secs et les biscuits qui sortent du placard, parfois d’une boîte réservée aux enfants et que personne d’autre n’ouvre. Pensez-y : une réserve à part est une réserve sans surveillance.',
        photo: photoVille('argenteuil', 'moulin-orgemont.jpg', 'Tourelle de brique rouge et toit pointu du moulin d’Orgemont à Argenteuil derrière des branches de mélèze', 'Le **moulin d’Orgemont** : les farines grossières figurent parmi les denrées que la mite alimentaire préfère.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Orgemont_-_Argenteuil_(FR95)_-_2024-04-16_-_1.jpg'),
      },
      {
        nom: 'Le soir, dans les pavillons du Val Notre-Dame',
        texte: 'Un étage, un grenier, un jardin : les pavillons du **Val Notre-Dame** rappellent encore les maisons peintes ici vers 1870. Quand les lampes s’allument, le papillon de la cuisine devient visible, et l’on croit qu’il vient d’entrer. Il peut être né sur place. En maison, le **soir** est aussi le moment de nourrir le chien ou le chat : le sac de **croquettes** du garage mérite la même attention que la farine. Suivez l’insecte des yeux avant de l’écraser, il indique parfois la pièce d’où il sort.',
        photo: photoVille('argenteuil', 'maisons-monet.jpg', 'Tableau impressionniste : maisons d’Argenteuil au XIXe siècle', 'Des **maisons d’Argenteuil** peintes au XIXe siècle : dans un pavillon, la recherche des mites passe aussi par le garage et le grenier.', 'Claude Monet', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Monet,_Claude_-_H%C3%A4user_in_Argenteuil_-_Alte_Nationalgalerie.jpg'),
      },
      {
        nom: 'La nuit, du côté des Coteaux',
        texte: 'La vigne couvrait autrefois ces pentes, et il en reste des noms de rues. Les villas des **Coteaux** ont remplacé les ceps, avec des chambres, des dressings, des combles. C’est au **coucher** que l’on touche aux lainages : le plaid du lit, la robe de chambre, le gilet posé sur une chaise. La mite des vêtements profite de l’obscurité, dans l’armoire comme sous le lit. Un tour de lampe torche sur les cols et les coutures, le soir du changement de draps, apprend davantage qu’une inspection en plein jour, porte entrouverte.',
        photo: photoVille('argenteuil', 'rue-de-sauvignon.jpg', 'Rue de Sauvignon à Argenteuil, longue haie de thuyas taillée, réverbère et pavillons au fond', 'La **rue de Sauvignon** garde un nom de cépage. Dans les maisons, plaids et gilets de laine sont à regarder à la lampe, le soir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Sauvignon_-_Argenteuil_(FR95)_-_2024-04-13_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Papillon du soir ou insecte de l’ombre ? Reconnaître les mites à Argenteuil',
    intro: 'L’heure et l’endroit donnent un premier avis, les ailes donnent le second. Voici quatre images à comparer avec ce que vous avez sous les yeux.',
    items: [
      {
        nom: 'Celle que l’on voit à table : la mite alimentaire',
        texte: 'Posée sur un mur de cuisine, elle ressemble à une petite écharde bicolore : **gris clair** près de la tête, **cuivre** vers l’extrémité. Les naturalistes l’appellent pyrale des fruits secs. Ce papillon ne vide aucun paquet, il se reproduit. Chaque femelle peut laisser **100 à 300 œufs**, qui donnent des larves après **2 à 14 jours**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : base claire, bout cuivré, deux couleurs que la mite des vêtements n’a pas.' },
      },
      {
        nom: 'Celle que l’on retrouve au ménage du matin',
        texte: 'Un papillon mort sur l’appui de fenêtre ou derrière le grille-pain garde sa **ligne de partage** entre le clair et le sombre. Ne le jetez pas avant de l’avoir photographié. Regardez ensuite au-dessus de vous : la larve, **blanc sale à rosée**, longue de 12 à 14 mm, quitte la nourriture quand elle a fini de grandir et grimpe là où le mur rencontre le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, trouvée au ménage : une photo nette suffit pour l’identifier.' },
      },
      {
        nom: 'Celle que l’on dérange en ouvrant l’armoire',
        texte: 'Dorée d’un bout à l’autre, **7 à 10 mm**, elle file dans un pli dès que la porte s’ouvre. Elle ne tourne pas autour des ampoules et l’adulte ne mange rien. Si un minuscule papillon blond détale quand vous décrochez un manteau, le reste de la penderie doit être contrôlé le jour où vous le voyez.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré qui disparaît dès que l’armoire s’ouvre.' },
      },
      {
        nom: 'Ce qu’elle a fait pendant que vous dormiez',
        texte: 'Les larves travaillent à l’abri, sans horaire. Elles laissent des trous aux bords irréguliers, des plaques de **soie**, et des grains de la **teinte du tissu** que l’on prend pour de la poussière. Cols, revers et coutures sont touchés d’abord. Une dépouille velue, sans aucun fil, désigne un autre coupable : l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé par des mites** : fibres coupées et petits grains sombres au même endroit.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une journée ordinaire suffit à entretenir des mites à Argenteuil',
    paras: [
      'Tout commence au **retour des courses**. Marché, commerces du centre, grande surface : le paquet peut être porteur d’œufs avant de passer votre porte, et rien ne se voit sur l’emballage. On range vite, on pose le neuf devant l’ancien, et l’ancien recule. La journée suivante, on se sert du premier paquet venu. Celui du fond attend. Un cycle de mite alimentaire peut se boucler en **25 jours**, d’après l’université du Kentucky : il suffit donc d’un mois sans regarder derrière.',
      'Ensuite vient ce que la routine **ne croise jamais**. On ouvre le café tous les matins, mais la composition de fleurs séchées, le bocal décoratif rempli d’épis, le paquet de fécule acheté pour une seule recette ? Ces objets sont en vue et personne ne les regarde plus. Du côté des chambres, c’est le chapeau de feutre, le coussin de plumes, le tapis dont un bord disparaît sous le buffet. Un vêtement porté régulièrement est rarement atteint ; celui que votre journée ignore devient intéressant pour les larves.',
      'Le bâti compte aussi. En 2023, **69,4 %** des logements d’Argenteuil sont des appartements et **28,9 %** des maisons (Insee). En immeuble chauffé, la mite alimentaire se reproduit en janvier comme en juillet. En pavillon, les journées se prolongent hors de la cuisine : garage, cave, abri, grenier où un oiseau a pu nicher. Les **plumes** d’un nid abandonné nourrissent la mite des vêtements, bien loin de l’armoire que l’on soupçonne.',
      'Enfin, il y a l’heure à laquelle on s’inquiète. Un papillon vu à vingt-deux heures ne pousse personne à vider ses placards, et le lendemain on y pense moins. C’est pour cela qu’un repère écrit vaut mieux qu’une impression : le jour, l’heure, la pièce. Trois soirs avec un papillon au même endroit forment déjà une piste. Plus vous en voyez, plus l’infestation est ancienne, et plus le **traitement** gagne à venir vite.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Argenteuil (95100) : le déroulé d’une demi-journée utile',
    etapes: [
      { t: 'La veille : la photo et l’heure', x: 'Vous envoyez sur WhatsApp l’insecte ou le dégât, avec le moment où vous l’avez vu. Nous donnons l’espèce et le prix, **dès 120 € TTC** pour une cuisine ou une penderie ; un logement entier ou un local professionnel se chiffre sur devis ([tarifs du traitement des mites](/tarifs/mites)).' },
      { t: 'L’arrivée : refaire votre parcours', x: 'Le technicien vous demande de rejouer votre journée. Où prenez-vous le café, où rangez-vous le goûter, où pend le manteau ? Il ouvre les paquets dans cet ordre, puis tout ce que vous n’avez pas cité : dessus de meuble, réserve du garage, dessous de tapis.' },
      { t: 'Le cœur du travail : traiter le support', x: 'Les denrées atteintes sortent en sac fermé. Vient l’**aspiration** des fentes, des charnières et des cocons, suivie de la **vapeur sèche** là où la matière l’accepte. Un **insecticide professionnel** peut compléter dans les fissures, à l’écart de la nourriture, des vêtements et de la literie.' },
      { t: 'La fin : reprendre le cours des choses', x: 'Vous savez quand réutiliser la pièce et comment ranger. Des **pièges à phéromones** gardent l’œil sur la suite. L’attestation est remise à qui en a besoin, bailleur ou syndic, et la **garantie d’un an** prend le relais, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Argenteuil (95100) : cinq moments, cinq situations types',
    cas: [
      { t: 'Au petit déjeuner : le paquet de céréales vivant', x: 'Situation type : un enfant repousse son bol, une petite chenille bouge entre les flocons. Le paquet part dans un sac noué, mais la recherche ne s’arrête pas là. Les larves prêtes à se transformer ont pu quitter la boîte. Avant tout traitement, nous inspectons l’étagère, ses trous de fixation et l’angle du plafond juste au-dessus.' },
      { t: 'En pleine cuisine : la semoule du grand sac', x: 'Imaginons un sac de dix kilos entamé pour une fête, puis replié dans le bas du placard. Des fils relient les grains. Le sac est perdu, les bocaux fermés de l’étagère se gardent. Nous traitons les joints et le socle du meuble, que l’on ne voit qu’en s’accroupissant.' },
      { t: 'Après l’école : la boîte à goûters', x: 'Dans ce cas type, chaque placard a été vidé, sauf la boîte en carton du bureau des enfants. Chocolat, noix, biscuits : le foyer s’y trouvait. Le technicien demande donc à voir tout ce qui se grignote, où que ce soit dans l’appartement.' },
      { t: 'Avant une sortie : le manteau troué', x: 'On le décroche pour partir, la lumière du couloir passe au travers. Il faudrait alors contrôler les voisins de cintre, le fond de l’armoire et le tapis de l’entrée. Le manteau va au nettoyage à sec, la penderie est aspirée puis traitée dans ses rainures.' },
      { t: 'À la fermeture : la réserve d’un commerce', x: 'Pour une boulangerie ou une épicerie du centre, nous pourrions intervenir une fois le rideau baissé. Sacs de farine contrôlés un par un, lots douteux mis à l’écart avec le responsable, sol et angles aspirés, pièges de suivi en place avant la réouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Argenteuil : locataire, bailleur ou copropriété, à qui revient la dépense ?',
    paras: [
      'Si la journée qui a fait entrer les mites est **la vôtre** (un paquet acheté, un tapis récupéré, un pull mal rangé), le traitement est en règle générale pour vous. Ni le bailleur ni la copropriété n’ont la main sur le contenu d’un placard.',
      'Tout dépend donc du **premier jour**. À Argenteuil, **55,2 %** des ménages étaient locataires en 2023 (Insee). La loi du 6 juillet 1989, dans son article 6, impose au bailleur de livrer un logement exempt d’espèces nuisibles et de parasites, et la notion de logement décent va dans le même sens. Des cocons présents dans une cuisine où vous n’avez encore rien rangé se photographient avant de déballer, puis se signalent par écrit.',
      'En immeuble, un local commun infesté ou un nid dans la toiture se règle avec le **syndic** ou l’organisme bailleur. La désinsectisation des parties communes figure parmi les charges récupérables auprès des locataires. L’attestation que nous remettons aide à séparer les deux situations ([qui paie contre les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Argenteuil ?', a: 'Comptez à partir de **120 € TTC** pour une pièce, cuisine ou penderie. Pour une maison complète, plusieurs pièces ou un commerce, le devis est gratuit et se prépare sur photo ([voir les tarifs mites](/tarifs/mites)).' },
    { q: 'Pourquoi je ne vois les papillons de cuisine que le soir ?', a: 'Vous êtes chez vous, la lumière est allumée et le mur est éclairé : les conditions sont réunies pour les remarquer. Rien ne prouve qu’ils viennent d’entrer. Cherchez dans un paquet, pas à la fenêtre.' },
    { q: 'J’habite une tour du Val d’Argent, faut-il prévenir les voisins ?', a: 'Commencez par contrôler vos propres réserves, y compris les croquettes et les fleurs séchées. Si tout est propre et que des papillons arrivent encore, parlez-en au palier et au bailleur. Une visite groupée situe mieux le départ.' },
    { q: 'Mon pavillon du Val Notre-Dame a un grenier : dois-je le faire contrôler pour des pulls troués ?', a: 'Oui, si la penderie ne montre aucun foyer. Vieux tapis, couvertures ou nid d’oiseau vide peuvent nourrir des larves au-dessus des chambres. Un nid encore habité ne se touche pas : on attend le départ des oiseaux.' },
    { q: 'J’ai des graines et des croquettes dans mon garage à Orgemont : est-ce un risque ?', a: 'Les deux figurent parmi les aliments que l’université du Kentucky associe à la mite alimentaire. Transvasez-les dans un bac à couvercle étanche et regardez le fond du sac. Des grains agglomérés par de la soie suffisent à désigner le foyer, donc l’endroit du traitement.' },
    { q: 'Dans les maisons des Coteaux, faut-il traiter chaque chambre ?', a: 'Le traitement se limite à celles où un signe existe : trou, soie, larve, papillon doré. Nous examinons les autres sans y appliquer quoi que ce soit. La surface d’une villa n’est pas une raison de tout traiter.' },
    { q: 'Une boulangerie ou un restaurant du centre peut-il être traité avant l’ouverture ?', a: 'Oui, nous calons l’horaire avec vous, tôt ou tard dans la journée, week-end compris et sans majoration. Le règlement européen n° 852/2004 demande aux professionnels de l’alimentation de maîtriser les nuisibles : l’attestation garde une trace de ce que vous avez fait.' },
    { q: 'Quel moment de la journée choisir pour le rendez-vous à Argenteuil ?', a: 'Celui où quelqu’un connaît la maison. Le technicien aura besoin de savoir qui range quoi. Pour le traitement, prévoyez de pouvoir vider le placard ou l’armoire concernée, le reste du logement peut continuer à vivre.' },
    { q: 'Quelle différence entre mite alimentaire et mite des vêtements ?', a: 'La première a des ailes à deux tons et vit de denrées sèches. La seconde est dorée, plus discrète, et ses larves mangent de la laine, de la soie, des plumes ou de la fourrure. Notre article détaille [comment les distinguer](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Peut-on tomber malade après avoir avalé une larve au petit déjeuner ?', a: 'Aucune maladie connue n’est transmise par la mite alimentaire. L’idée reste désagréable, et un paquet souillé se jette. Si vous ressentez quelque chose d’inhabituel, un médecin ou un pharmacien vous répondra mieux que nous.' },
    { q: 'Les mites sortent-elles la nuit pour piquer ?', a: 'Non, ni l’une ni l’autre ne pique, de jour comme de nuit. Des marques sur la peau au réveil appellent une autre recherche. La mite des vêtements peut en revanche provoquer des réactions chez des personnes allergiques.' },
    { q: 'Que vérifier dans le placard du petit déjeuner ?', a: 'Les flocons, le muesli, le cacao, le café, le thé, les fruits secs et le lait en poudre. Renversez une poignée de chaque produit sur une assiette claire. Fils, petites chenilles ou grumeaux : le paquet part, et l’étagère doit être aspirée.' },
    { q: 'Congeler la farine règle-t-il le problème ?', a: 'Pour un petit sac, quatre jours à **−18 °C** tuent ce qu’il contient. Cela ne fait rien aux cocons déjà partis dans les fentes du meuble. Le froid protège un aliment, il ne remplace pas le traitement d’une cuisine.' },
    { q: 'Et pour un gilet ou une écharpe en laine ?', a: 'La durée s’allonge : au moins **deux semaines entre −18 et −20 °C**, en sac étanche, selon English Heritage. Si l’étiquette le permet, un lavage à chaud ou un passage au sèche-linge va plus vite. Les pièces fragiles vont au nettoyage à sec.' },
    { q: 'Le tapis du salon est mangé d’un seul côté, pourquoi ?', a: 'Parce que ce côté est caché. Les larves évitent la lumière et le passage, elles se tiennent sous le canapé ou le long du mur. Retournez le bord, puis aspirez les deux faces et le sol. Nous complétons selon la matière du tapis.' },
    { q: 'Un piège du commerce peut-il me débarrasser des mites ?', a: 'Non. Un piège à phéromones retient des mâles d’une espèce ; les femelles et les larves continuent. Nous nous en servons comme d’une horloge de contrôle : il dit si l’activité baisse, pas si elle est terminée partout.' },
    { q: 'J’ai retrouvé des boules antimites dans l’armoire de famille, que faire ?', a: 'Ne les remettez pas en service. Les anciennes pouvaient contenir du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Le cèdre, lui, est rarement efficace d’après l’université du Kentucky.' },
    { q: 'Quand saurai-je que c’est fini ?', a: 'Après le traitement, quelques papillons tardifs peuvent sortir de cocons formés avant notre visite. Ce qu’il faut suivre, c’est la tendance, soir après soir. De nouvelles larves ou des captures en hausse justifient un appel, et la garantie d’un an s’applique.' },
    { q: 'Venez-vous aussi dans les communes qui touchent Argenteuil ?', a: 'Oui, notamment à [Bezons](/mites/bezons), [Colombes](/mites/colombes), [Gennevilliers](/mites/gennevilliers), [Épinay-sur-Seine](/mites/epinay-sur-seine), [Sannois](/mites/sannois) et [Sartrouville](/mites/sartrouville). Les autres villes sont réunies sur la page [mites : notre service](/services/mites).' },
    { q: 'Que dire au téléphone pour gagner du temps ?', a: 'Quatre choses : la pièce, l’heure, ce que vous avez vu, ce que vous avez déjà jeté. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. Votre **exterminateur** vous répond par une espèce, un prix et une proposition de rendez-vous.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Argenteuil (Val-d’Oise)', 'quartiers, Val d’Argent, Orgemont, vigne, peintres'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Argenteuil (95100) : 7 repères pour la journée',
      points: [
        '**Matin** : versez céréales, thé et cacao sur une assiette claire avant de les ranger.',
        '**Midi** : regardez le fond des grands sacs, riz, semoule, lentilles.',
        '**Goûter** : n’oubliez pas les réserves des enfants et celles des animaux.',
        '**Soir** : notez l’heure et la pièce quand un papillon se montre.',
        '**Coucher** : inspectez cols et coutures des lainages à la lampe.',
        '**Prix** : dès 120 € TTC pour une pièce, devis pour le reste ([tarifs](/tarifs/mites)), garantie 1 an.',
        '**Urgence** : nous répondons 7j/7, soir et week-end au même tarif.',
      ],
    },
    barometre: 'Les durées, les tailles et les températures citées ici sont publiques, et leurs références figurent plus bas. Deux lectures pour prolonger : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte s’est envolé avant la photo ? Parcourez [notre outil d’identification](/identifier-nuisible), choisissez l’image la plus proche et dites-nous laquelle : c’est un bon point de départ.',
    methodes: {
      titre: 'Élimination des mites à Argenteuil : quelle méthode à quel moment du chantier ?',
      intro: 'Les techniques ne s’opposent pas, elles se succèdent. Nous possédons toute la panoplie et n’employons que ce que votre situation demande.',
      items: [
        { t: 'D’abord, le tri', x: 'Rien ne se traite tant que la denrée infestée est encore là. Chaque paquet est ouvert, et l’on garde sans regret ce qui était en verre ou en boîte métallique fermée.' },
        { t: 'Ensuite, l’aspirateur', x: 'Un embout étroit, des trous d’étagère, une charnière, une plinthe. L’aspiration emporte cocons et larves, puis le sac est évacué hors du logement.' },
        { t: 'Puis la vapeur sèche', x: 'La chaleur agit sur les bords de tapis, les tissus d’ameublement et les étagères qui la supportent. Elle ne laisse pas de protection derrière elle, il faut donc être complet.' },
        { t: 'Si besoin, l’insecticide', x: 'Placé par un technicien Certibiocide dans les interstices, quand les larves se sont dispersées. Vous connaissez le délai avant de remettre la vaisselle ou les cintres.' },
        { t: 'En parallèle, le froid', x: 'Pendant que la pièce est traitée, la soie, la fourrure ou la laine fine peuvent passer au congélateur en sac étanche, le temps nécessaire à leur protection.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Argenteuil pour des mites',
      items: [
        { t: 'Nous écoutons vos habitudes', x: 'Le trajet d’une journée conduit plus vite au foyer qu’un vidage général des placards.' },
        { t: 'Nous disons le prix avant', x: 'Un traitement dès 120 € TTC, annoncé d’après vos images, identique le samedi soir et le mardi matin.' },
        { t: 'Nous travaillons à votre heure', x: 'Tôt, tard, le dimanche : le rendez-vous s’adapte à votre emploi du temps ou à celui de votre commerce.' },
        { t: 'Nous choisissons avec vous', x: 'Avec ou sans insecticide, la méthode est discutée devant le meuble ou le tapis concerné.' },
        { t: 'Nous restons discrets', x: 'Un véhicule banalisé est possible sur demande, en immeuble comme devant une boutique.' },
        { t: 'Nous restons joignables', x: 'Garantie d’un an, attestation écrite et quelqu’un au téléphone si un doute revient.' },
      ],
    },
    attente: {
      titre: 'Mites à Argenteuil : de votre appel à notre venue, que faire ce jour-là ?',
      faire: [
        'Faire une **photo nette**, avec une pièce de monnaie pour l’échelle.',
        'Fermer les denrées atteintes dans un **sac noué**, puis les sortir du logement.',
        'Mettre le **reste des paquets** en bocaux ou en boîtes qui ferment.',
        'Laisser le **vêtement troué** seul dans un sac, sans le secouer.',
        'Écrire l’**heure** et la **pièce** à chaque papillon aperçu.',
      ],
      eviter: [
        'Pulvériser une **bombe** au-dessus des aliments ou de la vaisselle.',
        'Remettre au placard un lainage **porté et non lavé**.',
        'Refaire des **réserves** avant que l’étagère soit traitée.',
        'Déplacer un tapis atteint **de pièce en pièce**.',
        'Écraser les papillons en pensant que **cela suffit**.',
      ],
      note: 'Des trous dans la laine, mais ni soie ni papillon ? L’[anthrène](/blog/anthrenes-origine-traitement) mérite d’être envisagé, sa larve velue attaque les mêmes matières.',
    },
    tarifsIntro: 'À Argenteuil, un traitement contre les mites se chiffre selon l’insecte, le nombre de pièces à reprendre et les textiles à préserver. Une photo envoyée le matin permet de connaître le prix avant de fixer l’heure du rendez-vous.',
    garantie: {
      titre: 'Un papillon un soir, après le traitement : que couvre la garantie à Argenteuil ?',
      paras: [
        'Les premiers soirs, un ou deux papillons peuvent encore apparaître. Ils étaient déjà en cocon le jour de notre passage et ne disent rien d’un échec. Notez-les, sans vider de nouveau les placards.',
        'Des larves récentes, des fils neufs dans un paquet acheté depuis, un trou qui n’existait pas : voilà ce qui doit vous faire appeler. Pendant **un an**, nous reprenons la recherche et retraitons si besoin, dans la cuisine comme dans la penderie.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Argenteuil : traiter les mites sans perdre une journée de travail',
      intro: 'La ville comptait **3 126 établissements employeurs** fin 2024 selon l’Insee. Pour ceux qui gardent des denrées ou des textiles, l’horaire de l’intervention compte autant que la méthode. Tout se prépare sur [notre page professionnels](/professionnels).',
      items: [
        { t: 'Boulangeries, traiteurs, restaurants', x: 'Passage avant la première fournée ou après le dernier service. Farines, noix, chocolat et épices sont contrôlés sac par sac, dans l’esprit du règlement (CE) n° 852/2004.' },
        { t: 'Épiceries et rayons de vrac', x: 'Les bacs se vident et s’aspirent un à un. Nous aidons à repérer l’arrivage suspect, celui qui a précédé les premiers papillons.' },
        { t: 'Hôtels', x: 'L’Insee en recense cinq dans la commune. Moquettes, couvertures et rideaux de laine sont inspectés chambre par chambre, entre un départ et une arrivée.' },
        { t: 'Ateliers et entrepôts des zones d’activités', x: 'Un stock de feutre, de laine ou de denrées sèches se visite allée par allée. Devis après repérage, traitement secteur par secteur, attestation à la fin.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq gestes à glisser dans la journée',
      items: [
        { t: 'Au retour des courses', x: 'Transvaser farine, riz et fruits secs dans du verre, tout de suite, avant de ranger le reste.' },
        { t: 'En cuisinant', x: 'Finir le paquet ouvert avant d’en entamer un autre, et jeter le fond que l’on n’utilisera pas.' },
        { t: 'En passant l’aspirateur', x: 'Aller jusqu’au bord des tapis et sous les meubles bas, là où l’on ne marche pas.' },
        { t: 'En rangeant le linge', x: 'Ne remettre en housse que de la laine propre et sèche : les traces de transpiration attirent les larves.' },
        { t: 'Une fois par saison', x: 'Ouvrir ce que la routine oublie, valise, carton de cave, coffre de grenier, et sortir ce qui ne sert plus.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Argenteuil (95100) : matin, soir ou dimanche',
      paras: [
        'Une réserve de boulangerie touchée avant la nuit de travail, un costume à porter le lendemain, des larves au-dessus du lit d’un bébé : l’**urgence** n’attend pas les heures de bureau. Nous répondons 7 jours sur 7, et le tarif ne change pas.',
        'Un appel au **07 68 07 72 19**, une photo sur WhatsApp, et vous savez quoi isoler en attendant. Notre **exterminateur de mites** part de Saint-Maurice et rejoint Argenteuil par l’A86, avec le prix du traitement déjà convenu.',
      ],
    },
    mairieNote: 'Des mites dans un appartement ou une maison d’Argenteuil se règlent entre occupant, propriétaire et **syndic**. La **mairie** et son service communal d’hygiène et de santé deviennent des interlocuteurs si un logement insalubre ou un local abandonné entretient des insectes dans l’immeuble.',
  },
}

export default fiche
