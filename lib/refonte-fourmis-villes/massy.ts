// Fourmis à Massy (91300), refonte du 23/12/2026. Fil de la page : « quand vais-je ne plus en voir ? » Le traitement raconté heure par
// heure puis jour par jour, dans une ville de gares. Aucun délai promis : 48 h « en général » (gérant), 5 à 10 jours et plusieurs
// semaines (UC IPM). Faits : geo.api (91377), Insee RP 2023 (25 297 logements, 22 435 appartements, 2 423 maisons, 30,8 % de 1946 à
// 1970, 29,6 % de 2006 à 2020, 59,7 % de locataires, 5 hôtels et 575 chambres), article Wikipédia.
// Limitrophes avec page fourmis : Palaiseau et Antony. Photos différentes de celles de la page souris.
// Écartés : tuilerie, entreprises, personnes, bidonvilles, horaires et fréquences des trains.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91377', 'Massy')
const WIKI_VILLE = wiki('Massy (Essonne)', 'gares et lignes, Massy-Opéra, Bièvre et ru des Gains, relief, sous-sol, communes limitrophes')
const INSEE_MAS = { label: 'Insee, dossier complet, Massy (91377) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91377' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: '« Quand est-ce que je n’en verrai plus ? » À Massy, ville de gares, on aime savoir à quelle heure le train arrive. Pour des fourmis, nous ne pouvons pas vous donner la minute, mais nous pouvons vous décrire le trajet : ce qui se passe le premier soir, au bout de 48 heures, la semaine suivante, et pourquoi il ne faut surtout pas tirer le signal d’alarme en route.',
  societe: {
    titre: 'Société de désinsectisation à Massy (91300) : un traitement expliqué étape après étape',
    paras: [
      'Un appât contre les fourmis a un défaut : il travaille sans bruit et sans spectacle. Pendant les premières heures, on voit encore des ouvrières, parfois même un petit attroupement autour d’une goutte, et l’on se dit que rien ne fonctionne. C’est là que tout se joue. Celui qui prend une éponge ou une bombe à cet instant arrête le traitement à sa place. Notre **société de désinsectisation** prend donc le temps de vous annoncer la suite, et ne se contente pas de poser le gel.',
      'Massy compte **51 729 habitants** sur 9,40 km² (geo.api.gouv.fr) et **25 297 logements** d’après l’Insee, dont 88,7 % d’appartements. Wikipédia la présente comme un carrefour ferroviaire majeur, avec les lignes B et C du RER, le TGV et le tramway T12, et comme la seule ville de banlieue parisienne dotée d’un opéra. Quand on rentre tard et que l’on repart tôt, un protocole clair, qui n’oblige pas à rester chez soi pendant une semaine, est particulièrement bienvenu.',
      'L’équipe part de Saint-Maurice et se déplace chaque jour, soirée et fin de semaine comprises. Nous nous occupons aussi, à Massy, des [punaises de lit](/punaises-de-lit/massy), des [cafards](/cafards/massy), des [souris](/souris/massy) et des [chenilles processionnaires](/chenilles-processionnaires/massy). Chaque nuisible a son propre rythme de traitement, et celui des fourmis est l’un des plus simples à suivre depuis chez soi.',
    ],
  },
  chiffres: [
    { valeur: '5 à 10 jours', texte: 'avec un appât pour voir nettement moins de fourmis, et parfois plusieurs semaines pour venir à bout de la colonie entière, selon l’université de Californie.', source: UC_IPM_FOURMIS },
    { valeur: '88,7 %', texte: 'des logements massicois sont des appartements (Insee, 2023). Un traitement au gel s’y fait sans quitter les lieux et sans vider les pièces.', source: INSEE_MAS },
    { valeur: '2 423', texte: 'maisons à Massy selon le même recensement, à peine un logement sur dix. Le suivi y inclut l’extérieur : terrasse, allée, abri.', source: INSEE_MAS },
    { valeur: '20 ans', texte: 'environ, l’espérance de vie d’une reine de fourmi noire des jardins. Attendre qu’elle parte d’elle-même n’est pas un plan raisonnable.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Massy : cinq secteurs, cinq raisons d’être patient ou d’aller vite',
    intro: 'La durée d’un traitement dépend moins de votre code postal que du bâtiment qui vous entoure : nid proche ou lointain, voisins à prévenir, bois à réparer. Voici ce que nous vérifions dans cinq décors massicois, sans affirmer qu’ils abritent des fourmis.',
    zones: [
      {
        nom: 'Autour de la gare de Massy-Verrières',
        texte: 'Des quais, du ballast, quelques touffes au bord du bitume : une gare est un lieu de passage, et ceux qui vivent à côté connaissent le prix d’une soirée libre. Nous pouvons poser le gel le soir ou le week-end. Ensuite, si vous avez un doute, une photo de la même plinthe, prise quelques jours plus tard, nous permet de vous dire si tout se déroule bien. Elle ne remplace pas un contrôle quand il s’impose, mais elle évite de poser un congé pour regarder un carrelage.',
        photo: photoVille('massy', 'gare-massy-verrieres.jpg', 'Quai de la gare de Massy-Verrières, panneau bleu au premier plan, voies et abris sous le soleil', 'La **gare de Massy-Verrières** : pour qui rentre tard, une pose en soirée et des nouvelles par photo font gagner du temps.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Massy_-_Verri%C3%A8res_Ligne_C-02.jpg'),
      },
      {
        nom: 'Villaine, entre kiosque et immeubles',
        texte: 'Un kiosque à musique, des pelouses, de grands arbres et une façade d’immeuble juste derrière. Ici, la colonie d’un rez-de-chaussée peut vivre à quelques pas, dans l’herbe, et le gel a peu de chemin à faire. Plus haut dans les étages, l’explication est à chercher ailleurs, et le délai s’allonge si plusieurs logements partagent la même fourmi. La première photo sert donc aussi à estimer la durée : couleur, taille, étage, et nous savons déjà si l’affaire se règle chez vous ou avec le voisinage.',
        photo: photoVille('massy', 'kiosque-villaine.jpg', 'Kiosque à musique de Villaine à Massy, toit gris clair et colonnes vertes, immeuble blanc derrière les arbres', 'Le **kiosque de Villaine** : une pelouse au pied d’un immeuble, donc deux origines possibles pour une même file.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Villaine_-_Massy_%28FR91%29_-_2025-04-19_-_1.jpg'),
      },
      {
        nom: 'Le mail de Vilmorin et ses haies taillées',
        texte: 'Une haie basse, des arbres en fleurs, des massifs serrés entre des résidences. L’endroit est agréable, et il change vite : une taille, un paillage neuf, un arrosage, et les fourmis peuvent modifier leurs itinéraires. Si une file réapparaît chez vous trois semaines après un traitement réussi, demandez-vous ce qui a bougé dehors. L’université de Californie conseille de tenir paillage et végétation à distance des murs ; dans une copropriété, une phrase dans le contrat d’entretien peut suffire.',
        photo: photoVille('massy', 'mail-vilmorin.jpg', 'Mail de Vilmorin à Massy au printemps, haie taillée au cordeau, arbres en fleurs et immeubles de part et d’autre', 'Le **mail de Vilmorin** au printemps : une haie retaillée ou un paillage neuf peut suffire à déplacer une piste.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vilmorin_mail_Vilmorin_3.jpg'),
      },
      {
        nom: 'La rue de Versailles et ses murs de moellons',
        texte: 'Une maison blanche derrière un mur de pierre irrégulier, coiffé de plantes : la colonie peut habiter le muret, la bordure ou le jardin qui se trouve derrière. Dans ce type d’adresse, le premier passage sert à observer dehors autant que dedans. Si la fourmilière se laisse atteindre, le traitement direct raccourcit l’attente. Si elle reste cachée dans la maçonnerie, c’est l’appât qui prend le temps d’y entrer, porté par les ouvrières, et l’on compte alors en semaines plutôt qu’en jours.',
        photo: photoVille('massy', 'maison-rue-versailles.jpg', 'Maison blanche de la rue de Versailles à Massy, volets clairs, derrière un haut mur de moellons couvert de plantes au sommet', 'Une maison de la **rue de Versailles** : quand le nid se cache dans un vieux mur, l’appât met plus de temps à l’atteindre.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_rue_de_Versailles_%C3%A0_Massy.jpg'),
      },
      {
        nom: 'L’espace Vilgénis et sa cabane de bois',
        texte: 'Au bord d’une allée, une construction de planches sombres sous un toit à deux pans. Le bois exposé aux saisons rappelle le seul cas où le gel ne suffit pas à conclure : la charpentière. Si vous possédez un abri de ce genre au fond du jardin, son état dicte le délai, car il faut sécher, réparer, parfois remplacer. Nous traitons les galeries, puis la suite dépend du menuisier et de la météo. Mieux vaut le savoir le premier jour que le découvrir au printemps suivant.',
        photo: photoVille('massy', 'espace-vilgenis-3.jpg', 'Petite cabane de planches sombres à toit à deux pans, au bord d’une allée et d’un garde-corps, espace Vilgénis à Massy', 'Une **cabane de bois** à Vilgénis : avec la charpentière, c’est la réparation du bois qui fixe la date de fin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Espace_%4Eaturel_Vilg%C3%A9nis_-_Massy_%28FR91%29_-_2025-04-19_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À Massy, quatre fourmis et quatre rythmes de traitement',
    intro: 'L’espèce est le premier facteur de durée. Avec la même quantité de gel et le même soin, deux fourmis différentes ne cèdent pas au même moment. Voici à quoi vous attendre avec chacune.',
    items: [
      {
        nom: 'Fourmi noire des jardins : le parcours classique',
        texte: 'Lasius niger, **3 à 5 mm**, vit en colonie de **5 000 à 15 000** individus selon la saison. Les ouvrières trouvent le gel, repartent au nid, reviennent accompagnées. L’attroupement des premières heures est donc une bonne nouvelle. La file s’amincit ensuite, puis s’arrête. Si le nid se trouve sous une dalle accessible, nous l’attaquons en même temps, ce qui raccourcit le parcours. Une ou deux retardataires, quelques jours après, ne doivent pas vous inquiéter.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Massy comme ailleurs, voir du monde autour du gel le premier soir est normal.' },
      },
      {
        nom: 'Fourmi pharaon : l’omnibus',
        texte: 'Monomorium pharaonis, **1,5 à 2,5 mm**, jaune pâle, ne quitte pas les **bâtiments chauffés** et reste active toute l’année. Ce traitement-là s’arrête à toutes les stations : votre logement, celui du palier, la gaine, parfois l’étage suivant. Il faut l’accord du bailleur ou du syndic, un gel qu’elle accepte et des contrôles. Annoncer un résultat éclair serait mentir. En revanche, la direction est connue, et chaque logement ajouté au plan rapproche de l’arrivée.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble massicois, sa durée de traitement dépend du nombre de voisins associés.' },
      },
      {
        nom: 'Fourmi charpentière : un arrêt pour travaux',
        texte: 'Camponotus ligniperda est la plus grande des quatre, avec **7 à 15 mm** pour l’ouvrière et 19 mm environ pour la reine. Elle creuse un bois **humide ou abîmé** ; la sciure retrouvée au pied d’un cadre ou d’un poteau la trahit. Deux chantiers se suivent : traiter les galeries, puis supprimer l’eau et remplacer la pièce. L’envol des insectes ailés se produit surtout en mai et juin, parfois jusqu’en août, et sert alors de rappel aux distraits.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : le traitement est une étape, le bois sec en est une autre, et l’ordre compte.' },
      },
      {
        nom: 'Fourmi des gazons : le trajet le plus court',
        texte: 'Tetramorium, petite et brun foncé, occupe **pelouses**, **dalles** et **pavés**. Quand elle entre, c’est par le bas : un seuil, un rail de baie, une fissure de carrelage en rez-de-chaussée. Une entrée, quelques gouttes, un joint neuf, et l’affaire est en général entendue. Si elle ne franchit pas la porte, le délai est encore plus bref : il n’y a rien à faire, sinon balayer le sable qu’elle rejette.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : tant qu’elle reste entre les dalles d’une allée massicoise, aucun traitement n’est utile.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui rallonge ou raccourcit un traitement à Massy : bâti, voisins, eau, vacances',
    paras: [
      '**Le bâti.** L’Insee attribue 30,8 % des résidences principales à la période 1946-1970 et 29,6 % aux années 2006-2020 : les deux grands âges de Massy font presque jeu égal. Massy-Opéra, décrit par Wikipédia comme l’un des premiers grands ensembles de la région, aligne des tours où une fourmi d’intérieur peut concerner plusieurs portes. Une résidence récente offre des passages plus faciles à lire, autour des baies et des gaines. Dans le premier cas, prévoyez du temps pour les autorisations ; dans le second, pour le petit joint à refaire.',
      '**Les voisins.** Un logement traité au milieu de dix logements qui ne le sont pas reste exposé si la colonie est commune. C’est une cause classique de retard, et elle ne dépend pas du produit. Un message dans le groupe de la résidence, le soir même de la pose, fait parfois gagner une semaine : qui en voit, où, de quelle couleur ?',
      '**L’eau.** La Bièvre borde la commune au nord, le ru des Gains passe en souterrain sous une bonne partie du territoire, et Wikipédia signale plusieurs bassins. Rien de tout cela ne fabrique des fourmis. Mais une fuite sous un évier ou une gouttière cassée garde un bois mouillé, et la charpentière en profite. Réparer avant de repeindre, dans cet ordre, évite de recommencer.',
      '**Les absences.** Un gel posé un vendredi travaille aussi pendant votre week-end. Partez tranquille, à deux conditions : ne rien laisser traîner de sucré, et ne pas confier les clés à quelqu’un qui fera le grand ménage. Dehors, laissez les fourmis du parc à leurs occupations, puisqu’elles aèrent la terre et recyclent les débris, selon l’université du Kentucky.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Massy (91300) : de l’heure zéro au dernier contrôle',
    etapes: [
      { t: 'Avant : la photo et le prix', x: 'Un cliché net, une pièce de monnaie pour l’échelle, l’étage et la pièce concernée. Par WhatsApp ou par téléphone, vous obtenez une première identification et un tarif : **à partir de 120 € TTC** pour un appartement, devis gratuit pour une maison ou un local ([prix détaillés](/tarifs/fourmis)). Vous savez donc combien, puis quand.' },
      { t: 'Heure zéro : la visite', x: 'Nous confirmons l’espèce, remontons la piste jusqu’à son entrée et cherchons le nid à l’intérieur comme à l’extérieur. Le **gel appât professionnel** est placé sur le trajet, en petites gouttes, à l’abri des enfants et des animaux. Un nid accessible est traité aussitôt. Nos techniciens sont **Certibiocide**.' },
      { t: 'Les jours suivants : on laisse faire', x: 'Les ouvrières emportent le gel et le distribuent, larves et reine comprises. En général, le trafic baisse sous 48 h. L’université de Californie parle de 5 à 10 jours pour une diminution nette avec un appât, et de plusieurs semaines pour la colonie entière. Vous n’avez rien à appliquer, seulement à vous retenir de nettoyer la piste.' },
      { t: 'Après : le contrôle et la fermeture', x: 'Une fois la file éteinte, l’entrée est colmatée. Un contrôle et un second passage sont prévus si besoin, par exemple quand un autre logement est concerné. La garantie dure un an sur les zones traitées, et une attestation peut être fournie au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Massy (91300) : cinq situations types, du plus rapide au plus long',
    cas: [
      { t: 'Le plus court : une file au seuil d’un rez-de-chaussée', x: 'De petites fourmis brunes passent sous une baie. Un point d’entrée unique, un appât, un joint. L’occupant envoie une photo du rail propre quelques jours plus tard, et l’histoire s’arrête là.' },
      { t: 'Court : la file noire de la cuisine', x: 'Trente ouvrières autour du gel le premier soir, trois le surlendemain. Le locataire nous écrit, inquiet de l’attroupement ; nous lui demandons de ne rien toucher. La baisse suit, le joint du plan de travail est repris ensuite.' },
      { t: 'Moyen : la maison au vieux mur', x: 'Le nid est quelque part dans la maçonnerie de clôture, hors d’atteinte. Le gel fait l’aller avec les ouvrières pendant plusieurs semaines. Le contrôle montre une file très réduite, un complément est posé, et la végétation du mur est rabattue.' },
      { t: 'Long : la tour où trois paliers sont touchés', x: 'De minuscules fourmis jaunes sont signalées à trois étages. Nous traitons les logements ouverts, puis ceux que le bailleur parvient à joindre. La durée se mesure ici en rendez-vous, et une liste des portes déjà ouvertes aide le bailleur à voir où l’on en est.' },
      { t: 'Le plus long : l’abri de jardin rongé', x: 'La sciure mène à un poteau noirci par une gouttière percée. Les galeries sont traitées dans la journée ; la gouttière et le poteau attendent l’artisan. Tant qu’ils ne sont pas changés, nous considérons que le travail n’est pas terminé.' },
    ],
  },
  quiPaie: {
    titre: 'À Massy, qui règle le traitement des fourmis, et faut-il attendre une réponse pour agir ?',
    paras: [
      'Avec **59,7 % de locataires** selon l’Insee, la question arrive vite dans la conversation. L’article 6 de la loi du 6 juillet 1989 oblige le bailleur à remettre un logement décent, et service-public.fr précise que l’absence de nuisibles en fait partie. Si les fourmis étaient là avant vous ou passent par un défaut du bâtiment, écrivez au **propriétaire** sans tarder, avec la date de la première apparition : un message envoyé le jour où l’on découvre le problème évite bien des discussions.',
      'Une file isolée, liée à l’usage du logement, reste en général du ressort de l’occupant. Entre les deux, demandez un accord écrit avant d’engager une dépense que vous souhaitez voir remboursée. Rien ne vous interdit en revanche de prendre des photos, de ranger les aliments et de nous demander un devis gratuit, qui servira de base à la conversation.',
      'Si plusieurs logements sont touchés, le **syndic** ou le bailleur organise l’intervention, et la part des parties communes peut entrer dans les charges récupérables d’après service-public.fr. En copropriété, un point à l’ordre du jour peut prendre des mois, un courriel au gestionnaire prend cinq minutes. Le détail des situations se trouve dans [qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) ; l’ADIL conseille gratuitement en cas de litige.',
    ],
  },
  faq: [
    { q: 'Combien de temps faut-il pour se débarrasser des fourmis à Massy ?', a: 'Une baisse visible se constate en général sous 48 h. Comptez ensuite de quelques jours à plusieurs semaines pour la colonie, selon l’espèce et l’emplacement du nid. Nous vous donnons une estimation après identification, jamais une date garantie.' },
    { q: 'Le gel est posé depuis une heure et j’en vois davantage : dois-je m’inquiéter ?', a: 'Non, c’est ce que l’on espère. Les ouvrières ont trouvé l’appât et en transportent vers le nid. Éloignez-vous, fermez la porte de la cuisine si cela vous gêne, et ne nettoyez surtout pas autour des gouttes.' },
    { q: 'Je prends le TGV demain pour dix jours : vaut-il mieux traiter avant ou après ?', a: 'Avant, si vous pouvez nous ouvrir. L’appât travaille en votre absence, sans surveillance. Videz la poubelle, rangez ce qui est sucré et laissez la piste en place ; à votre retour, une photo de l’endroit nous dira s’il faut repasser.' },
    { q: 'J’habite au dixième étage à Massy-Opéra : le délai est-il plus long qu’en rez-de-chaussée ?', a: 'Cela dépend de l’espèce, pas du nombre de marches. Une fourmi noire venue d’un bac de loggia se règle à l’étage. Une pharaon partagée avec d’autres appartements demande un travail coordonné avec le bailleur, donc davantage de temps.' },
    { q: 'Les travaux des lignes de train dérangent-ils les nids au point de les envoyer chez nous ?', a: 'Nous n’avons aucun élément pour l’affirmer. Si une file apparaît après des travaux proches, cherchez d’abord une ouverture récente dans votre propre bâtiment. La piste, remontée depuis votre cuisine, donnera la réponse.' },
    { q: 'Ma maison du Pileu est en haut de la ville, sur un terrain sableux : est-ce propice aux fourmis ?', a: 'Wikipédia mentionne du sable de Fontainebleau et de la meulière dans le sous-sol massicois, sans que cela permette de prédire une présence de fourmis. Regardez plutôt la terrasse, les joints et la végétation contre le mur : c’est là que se décide l’entrée.' },
    { q: 'Le parc de Vilgénis est voisin de mon jardin : va-t-il réalimenter la colonie sans fin ?', a: 'Un parc contient ses propres fourmis, qui n’ont pas de raison de viser votre évier. Une fois votre colonie traitée et votre seuil refermé, le jardin peut rester vivant. Nous n’intervenons pas dans l’espace public.' },
    { q: 'Je vis en résidence neuve à Massy : le promoteur est-il responsable d’une file de fourmis ?', a: 'Une file ne suffit pas à désigner un responsable. Si nous constatons un joint absent ou un fourreau resté ouvert, notre attestation le décrit et vous pouvez la joindre à votre demande auprès du syndic, qui sait quelles garanties s’appliquent.' },
    { q: 'Quel est le prix d’un traitement anti-fourmis à Massy ?', a: 'Pour un appartement, le tarif commence à **120 € TTC**. Les maisons, copropriétés, hôtels et commerces reçoivent un devis gratuit. Le prix ne varie pas selon le nombre de jours que l’appât mettra à agir ([consulter les tarifs](/tarifs/fourmis)).' },
    { q: 'Puis-je cuisiner le soir de l’intervention ?', a: 'Oui. Le gel est placé dans des angles, des fentes ou des boîtes, loin du plan de préparation. Essuyez vos surfaces habituelles en contournant les points que nous vous avons montrés, et refermez les emballages une fois le repas prêt.' },
    { q: 'Mon robot aspirateur risque-t-il de gâcher le traitement ?', a: 'Oui, s’il passe sur les gouttes ou sur la piste. Programmez-le dans les autres pièces pendant quelques jours, ou bloquez l’accès avec une chaise. Même prudence avec la serpillière et les lingettes parfumées.' },
    { q: 'La file s’est arrêtée puis a repris au bout de trois semaines : que s’est-il passé ?', a: 'Plusieurs explications sont possibles : un nid très peuplé, un gel épuisé, une autre entrée. Envoyez une photo sans pulvériser. Un contrôle permet de compléter l’appât, et la garantie d’un an s’applique sur les zones déjà traitées.' },
    { q: 'Existe-t-il un produit plus rapide que le gel ?', a: 'Une pulvérisation paraît plus rapide, car elle tue les ouvrières visibles. L’université de Californie explique toutefois qu’elle n’atteint pas le nid. Vous gagnez une soirée, puis tout recommence. Le gel paraît lent parce qu’il va plus loin.' },
    { q: 'Et un diffuseur automatique acheté en magasin ?', a: 'L’université du Kentucky rappelle que ces appareils n’atteignent pas les insectes cachés. Or une colonie passe l’essentiel de son temps à l’abri. Ajoutez la vaisselle à relaver et l’aération de la pièce : le gain de temps est illusoire.' },
    { q: 'Nous avons un chaton très curieux : combien de temps le tenir à l’écart ?', a: 'Dites-le-nous avant la pose : nous choisissons alors des boîtes fermées ou des fentes inaccessibles, plutôt que de vous demander d’enfermer l’animal. Déplacez sa gamelle loin de la piste et retirez les restes après chaque repas.' },
    { q: 'Un essaim d’ailées sort d’un cadre de fenêtre : faut-il venir tout de suite ?', a: 'Appelez, car un nid peut se trouver dans le bois ou juste derrière. Capturez deux insectes, photographiez le cadre et cherchez de la sciure. Pendant ce temps, notre article sur les [fourmis ailées](/blog/fourmis-volantes-maison) vous aide à garder votre calme.' },
    { q: 'Je gère un hôtel près des gares : comment traiter une chambre sans la bloquer longtemps ?', a: 'Nous passons entre deux clients, avec un gel discret et sans odeur de pulvérisation, puis nous convenons avec vous du moment de la remise en vente. L’Insee recense cinq hôtels et 575 chambres à Massy ; pour ces établissements, tout se fait sur devis.' },
    { q: 'Intervenez-vous le dimanche ou tard le soir à Massy ?', a: 'Oui, tous les jours, y compris en soirée. Pour une urgence, appelez le **07 68 07 72 19** plutôt que d’écrire : nous vous proposons un créneau pendant la conversation, et vous pouvez envoyer les photos ensuite.' },
    { q: 'Allez-vous aussi à Palaiseau, Antony ou dans les communes voisines ?', a: 'Oui. [Palaiseau](/fourmis/palaiseau) au sud-ouest et [Antony](/fourmis/antony) au nord-est sont limitrophes et ont leur page. Nous couvrons aussi Verrières-le-Buisson, Igny, Champlan, Chilly-Mazarin et Wissous. Le protocole complet est décrit sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que se passe-t-il à la fin de l’année de garantie ?', a: 'La couverture s’arrête, pas nos conseils. Faites un tour des seuils et des joints à ce moment-là, comme on fait réviser une chaudière. Si une file reparaît plus tard, une nouvelle photo suffit pour savoir s’il s’agit de la même espèce.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MAS, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Massy (91300) : le déroulé en sept lignes',
      points: [
        '**Tout de suite** : une photo de l’insecte et de la piste, puis on range le sucre.',
        '**À l’appel** : une espèce probable et un prix, dès 120 € TTC en appartement ([tarifs](/tarifs/fourmis)).',
        '**Le jour de la visite** : gel sur la piste, nid traité s’il est accessible, aucune pièce à vider.',
        '**Le premier soir** : davantage d’ouvrières autour des gouttes, et c’est normal.',
        '**Sous 48 h, en général** : une file plus maigre, parfois déjà interrompue.',
        '**Les semaines suivantes** : la colonie s’éteint, l’entrée est refermée, un contrôle a lieu si besoin.',
        '**Pendant un an** : garantie sur les zones traitées, et une équipe joignable 7j/7.',
      ],
    },
    barometre: 'Les durées citées ici ont deux origines : ce que nous constatons en intervention pour les 48 heures, et l’université de Californie pour les 5 à 10 jours et les semaines qui suivent. Les mesures des insectes et l’âge des reines proviennent des fiches citées en bas de page. Le [portrait des espèces de fourmis](/fourmis) complète le tout.',
    interventionNote: 'Avant de lancer le compte à rebours, soyez sûr de l’insecte : l’[outil d’identification](/identifier-nuisible) compare les nuisibles les plus courants, et la page [services fourmis](/services/fourmis) explique comment nous choisissons l’appât.',
    methodes: {
      titre: 'Appât, traitement du nid, réparation : combien de temps demande chaque méthode à Massy ?',
      intro: 'Aucune technique n’est la meilleure dans l’absolu. Chacune a son tempo, et nous en combinons parfois deux.',
      items: [
        { t: 'Le gel appât', x: 'Pose courte, effet progressif. C’est la méthode de fond pour les quatre espèces, avec une formule différente selon l’insecte. Son avantage tient en une phrase : les ouvrières font le voyage que personne d’autre ne peut faire.' },
        { t: 'Le traitement du nid', x: 'Plus immédiat, à condition de voir le nid : sous une dalle que l’on soulève, dans un poteau, au pied d’un mur. Il vient en renfort du gel et permet d’abréger la suite.' },
        { t: 'Le colmatage', x: 'Il se fait après l’extinction de la file, jamais avant : refermer trop tôt pousse les ouvrières à sortir ailleurs et brouille le suivi. L’université du Kentucky cite seuils, fenêtres, tuyaux et câbles comme points à calfeutrer.' },
        { t: 'La réparation du bois', x: 'C’est l’étape la plus lente, et elle ne dépend pas de nous. Nous indiquons la pièce humide ou creusée ; un professionnel du bâtiment prend la relève.' },
        { t: 'Le traitement d’immeuble', x: 'Rapide sur le papier, long dans l’agenda, car il faut ouvrir des portes. Un seul interlocuteur chez le bailleur et une liste de logements à jour font gagner un temps considérable.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Massy : ce qui se passe avant, pendant et après',
      items: [
        { t: 'Avant : une réponse sur photo', x: 'Vous ne bloquez pas une matinée pour obtenir un tarif.' },
        { t: 'Avant : un prix écrit', x: 'Dès 120 € TTC en appartement, devis gratuit pour tout autre lieu.' },
        { t: 'Pendant : une pose propre', x: 'Pas de brouillard, pas de placards à vider, un gel hors de portée posé par un technicien Certibiocide.' },
        { t: 'Pendant : des explications', x: 'Nous vous disons ce qui est normal et ce qui doit vous faire rappeler.' },
        { t: 'Après : un œil sur la suite', x: 'Une photo suffit pour nous donner des nouvelles ; nous repassons si besoin.' },
        { t: 'Après : une preuve', x: 'L’attestation date l’intervention et décrit les zones traitées, utile pour un propriétaire ou un syndic.' },
      ],
    },
    attente: {
      titre: 'Massy : que faire dans les heures qui précèdent et suivent la pose du gel ?',
      faire: [
        'Laisser la **piste visible** jusqu’à notre arrivée.',
        'Dégager le **bas des meubles** concernés.',
        'Fermer **miel, sirop, biscuits** et croquettes.',
        'Photographier la file **chaque soir**, au même endroit.',
        'Prévenir toute la **maisonnée** de ne rien essuyer.',
      ],
      eviter: [
        'Sortir la **bombe** dès la première heure.',
        'Laver le sol à la **javel** autour des gouttes.',
        'Ajouter un **second appât** du commerce.',
        'Reboucher l’**entrée** pendant que la file circule.',
        'Conclure à un **échec** le lendemain matin.',
      ],
      note: 'Si la cuisine est touchée, l’article [fourmis dans la cuisine : comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) complète cette liste en attendant la visite.',
    },
    tarifsIntro: 'À Massy, le montant se fixe au départ et non à l’arrivée : il dépend de l’espèce, de la surface à inspecter et de la présence d’un extérieur. Une photo et l’étage suffisent pour recevoir un tarif.',
    garantie: {
      titre: 'Un an de garantie à Massy : le temps long contre les fourmis',
      paras: [
        'Une colonie peut mettre quelques semaines à disparaître ; la garantie, elle, dure un an sur les zones traitées. Elle couvre donc un printemps et un été complets, les deux saisons où une nouvelle file se remarque le mieux. Au premier retour, écrivez-nous avec une photo.',
        'Nous vérifions d’abord que l’espèce est la même et que l’appât n’a pas été recouvert par un autre produit. Puis nous complétons le traitement. Si la cause est ailleurs, un palier non traité ou un bois encore humide, nous vous le disons et l’attestation le mentionne.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, restaurants et syndics de Massy : traiter sans arrêter l’activité',
      intro: 'Pour un professionnel, la bonne question n’est pas seulement « combien de jours », mais « à quelle heure ». Nous calons l’intervention sur vos creux.',
      items: [
        { t: 'Hôtellerie', x: 'Passage après le départ des clients, inspection de la salle de bains, du plateau de courtoisie et de la fenêtre. Le gel reste invisible, et la chambre mitoyenne est vérifiée dans la foulée.' },
        { t: 'Restauration et commerces', x: 'Intervention avant l’ouverture ou après le service. Le règlement (CE) 852/2004 impose de maîtriser les nuisibles : l’attestation datée se range avec vos autres documents d’hygiène.' },
        { t: 'Bureaux', x: 'Tisanerie, corbeilles, plantes du hall : trois arrêts sur le parcours. Nous venons le soir ou le samedi, en véhicule banalisé si vous le demandez, et vos équipes ne s’aperçoivent de rien.' },
        { t: 'Résidences et foyers', x: 'Le gestionnaire affiche les dates dans le hall et note les portes restées fermées. C’est la meilleure façon d’éviter qu’une pharaon ne prenne la correspondance d’un étage à l’autre.' },
      ],
    },
    prevention: {
      titre: 'Fourmis à Massy : dix minutes par saison pour ne pas recommencer',
      items: [
        { t: 'Au printemps', x: 'Tour des seuils et des baies, joint repris où il s’écarte. Une première éclaireuse se remarque mieux sur un sol net.' },
        { t: 'En juin', x: 'Coup d’œil aux bois extérieurs : sciure, tache d’eau, insecte ailé. C’est la bonne période pour repérer la charpentière.' },
        { t: 'En été', x: 'Fruits au frais, poubelle fermée, gamelle rincée après le repas. Les branches qui touchent la façade sont taillées.' },
        { t: 'À l’automne', x: 'Gouttières vidées, feuilles et paillage éloignés du mur, pots rentrés après avoir regardé dessous.' },
        { t: 'En hiver', x: 'Une fourmi jaune et minuscule dans une pièce chauffée ? N’attendez pas le printemps : à cette saison, l’indice est précieux.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Massy (91300) : quand il ne faut pas attendre le lendemain',
      paras: [
        'Certaines situations ne supportent pas la patience que nous prêchons ici : une file dans le lit d’un nourrisson, des ailées qui sortent d’un mur en plein repas, une cuisine professionnelle touchée avant le service. Pour ces **urgences**, téléphonez au **07 68 07 72 19**, soir et week-end compris.',
        'Pendant l’appel, l’**exterminateur** vous indique quoi déplacer et quoi laisser. Le gel ne deviendra pas instantané pour autant, mais la source sera identifiée, l’accès repéré et la chambre ou la cuisine de nouveau utilisable avec des consignes précises.',
      ],
    },
    mairieNote: 'La mairie de Massy n’a pas à traiter les fourmis d’un logement privé. Prévenez-la si la colonie vient d’un équipement public proche de chez vous, et passez par le bailleur ou le syndic pour un immeuble. Un écrit daté vaut mieux qu’un appel dont il ne reste rien.',
  },
}

export default fiche
