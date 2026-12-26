// Mites à Ermont (25/12/2026). Angle : démonter, traiter, remonter. La ville a gardé un club des années Mille Clubs, bâti et décoré par ses jeunes ; un meuble infesté se traite comme un ouvrage que l’on démonte : tiroirs, tablettes, taquets, plinthes, puis la penderie, et l’on remonte dans l’ordre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ermont.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95219', 'Ermont')
const INSEE = { label: 'Insee, comparateur de territoires, Ermont (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95219' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous avez vidé le placard, lavé les tablettes, et les mites sont encore là ? C’est qu’il fallait aller un cran plus loin : retirer le tiroir, ôter les taquets, déposer la plinthe. À Ermont, nous traitons une cuisine ou une penderie comme un assemblage. On démonte ce qui cache le foyer, on l’élimine, on remonte.',
  societe: {
    titre: 'Société de désinsectisation à Ermont (95120) : démonter la cachette des mites',
    paras: [
      'Un meuble de cuisine est un empilement de vides. Derrière le tiroir, quelques centimètres. Dans chaque trou de taquet, la place d’un cocon. Sous le caisson, une bande de sol que l’éponge n’a jamais touchée. Quand les **mites** reviennent après un grand nettoyage, c’est généralement là que la réponse se trouve. Notre **société de désinsectisation** ouvre ces volumes un par un, au lieu de répéter un ménage que vous avez déjà fait, et bien fait.',
      'L’idée va bien à la ville. Son seul monument historique, le **Club des Espérances**, est né d’un concours national qui finançait des lieux bâtis et décorés par les jeunes eux-mêmes. Savoir comment une chose tient aide à la réparer. Ermont réunit **29 489 habitants** sur **4,15 km²** (Insee), avec des résidences, des maisons en meulière et un quartier de gare reconstruit. Trois sortes de murs, trois sortes de rangements, trois façons de les ouvrir.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice** par l’A86 et l’A15, y compris le dimanche, sans prix de nuit. Si vous découvrez derrière le caisson des crottes plutôt que des cocons, il faudra une [dératisation à Ermont](/deratisation/ermont). Si l’insecte vit dans le sommier et vous pique, voyez les [punaises de lit à Ermont](/punaises-de-lit/ermont).',
    ],
  },
  chiffres: [
    { valeur: '71,6 %', texte: 'des logements ermontois étaient des appartements en 2023. Placards en hauteur, caissons d’angle, dressing : le moindre volume peut y servir de rangement.', source: INSEE },
    { valeur: '29 489', texte: 'habitants à Ermont sur 4,15 km², soit 7 099 par km² : une commune très urbanisée, desservie par quatre gares.', source: GEO },
    { valeur: '25 jours', texte: 'au plus court pour qu’un œuf de mite alimentaire devienne papillon. Un caisson négligé peut relancer l’histoire en moins d’un mois.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'environ pour une larve de mite des vêtements à son maximum : elle tient dans la rainure d’un parquet ou la glissière d’une porte.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Ermont : ce que l’on démonte, secteur par secteur',
    intro: 'Le tournevis ne sert pas partout de la même manière. Selon l’âge et la forme du logement, nous n’ouvrons pas les mêmes meubles, ni dans le même ordre.',
    zones: [
      {
        nom: 'Ermont-Eaubonne, la cuisine intégrée',
        texte: 'Depuis 1996, le quartier de la **gare** s’est reconstruit avec des immeubles, des bureaux et des commerces. Dans un logement de cette génération, la cuisine peut être faite de caissons fixés au mur, serrés les uns contre les autres. L’extérieur est lisse, l’arrière ne l’est pas. Une larve de **mite alimentaire** repue s’y glisse par le passage d’un tuyau. Nous sortons les tiroirs, retirons la plinthe clipsée quand elle le permet, puis aspirons derrière. Le traitement commence seulement quand ce vide est visible d’un bout à l’autre.',
        photo: photoVille('ermont', 'gare-ermont-eaubonne-2.jpg', 'La façade vitrée de la gare d’Ermont-Eaubonne, ses brise-soleil rouges et son horloge', 'La **gare d’Ermont-Eaubonne** : dans les immeubles récents voisins, les mites peuvent se cacher derrière les caissons de cuisine.', 'Remontees', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_voyageurs_gare_Ermont_Eaubonne.jpg'),
      },
      {
        nom: 'Le centre et la halle, le placard d’angle',
        texte: 'La **halle du marché** et ses toits en dents de scie fournissent farine, fruits secs et épices. De retour chez vous, un achat peut finir dans le meuble d’angle, celui dont on ne voit jamais le fond. Un sachet tombé derrière le plateau tournant peut y rester des mois. C’est la première pièce que nous démontons dans ce type de cuisine : on retire le plateau, on éclaire, et l’on découvre ce qui nourrissait les papillons.',
        photo: photoVille('ermont', 'marche.jpg', 'La halle du marché d’Ermont, ses toits en dents de scie, ses verrières vertes et ses grilles roses', 'La **halle du marché d’Ermont** : un sachet d’épices perdu au fond d’un meuble d’angle peut entretenir des mites alimentaires.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Ermont_-_Le_marche.jpg'),
      },
      {
        nom: 'Cernay, la maison et ses menuiseries',
        texte: 'Ancien hameau devenu quartier de gare, **Cernay** garde le nom d’une ancienne commanderie. Une maison ancienne peut avoir des placards sous l’escalier, des plinthes hautes, un parquet disjoint. La poussière de laine s’y dépose, et les larves de la **mite des vêtements** y trouvent un abri à deux pas de l’armoire. Rien n’est à arracher : on aspire lentement les joints, on passe la vapeur si le bois la supporte, et l’on réserve l’insecticide aux fissures habitées.',
        photo: photoVille('ermont', 'rue-saint-gratien.jpg', 'Maisons en meulière de la rue de Saint-Gratien à Ermont, toits de tuiles rouges, piliers de brique et clôture grise', 'Maisons en meulière, **rue de Saint-Gratien** : parquets et plinthes anciennes peuvent retenir de la poussière de laine et abriter des larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saint_Gratien_-_Ermont_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Le Gros Noyer, le garage et l’établi',
        texte: 'Le nom fait penser aux **noix**, un aliment que la mite alimentaire apprécie. Si vous en gardez au garage, entre l’établi et les conserves, vérifiez le cageot avant d’accuser la cuisine. Même chose pour les croquettes du chien et les graines des oiseaux. L’étagère métallique d’un garage se démonte en quelques gestes, et les angles repliés du métal offrent un abri aux cocons. Nous la sortons du mur, nous l’aspirons des deux côtés, puis nous regardons la paroi qu’elle cachait.',
        photo: photoVille('ermont', 'gare-gros-noyer.jpg', 'Les voies ferrées du Gros Noyer à Ermont, des toits de tuiles, de grands pins et la colline boisée de Montmorency au loin', 'Les voies du **Gros Noyer** et les toits du quartier : noix, graines et croquettes du garage peuvent nourrir les mites alimentaires.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Ermont_-_Gare_du_Gros_Noyer_-_Saint-Prix_01.jpg'),
      },
      {
        nom: 'Les Espérances et le Foirail, le lit à tiroirs',
        texte: 'En résidence, on gagne de la place où l’on peut : lit coffre, banquette, dessus d’armoire. Ces volumes peuvent accueillir couvertures, manteaux d’hiver, tapis roulé. Ils sont sombres et peu ouverts, exactement ce que recherche la mite des vêtements. Nous soulevons le sommier, sortons les tiroirs de leur rail et regardons **sous le fond**, là où la poussière et les fourreaux de soie se rassemblent.',
        photo: photoVille('ermont', 'club-esperances.jpg', 'Les deux coques métalliques arrondies du Club des Espérances à Ermont, vues à travers un grillage', 'Le **Club des Espérances**, monument historique d’Ermont : comme lui, un meuble de rangement a une structure qu’il faut connaître pour en déloger les mites.', 'Benoît Bâlon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Club_des_Esp%C3%A9rances_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Ermont : quatre pièces détachées pour les identifier',
    intro: 'Avant de sortir les outils, on détermine quel meuble ouvrir. Une aile, un cadavre, une silhouette dorée, un trou : chacun renvoie à un endroit précis.',
    items: [
      {
        nom: 'L’aile en deux panneaux : cuisine',
        texte: 'Imaginez deux planches de bois différents assemblées bout à bout, l’une **grisée**, l’autre **cuivrée** : voilà l’aile de la mite alimentaire. Quand elle apparaît, on ouvre les caissons de provisions. Une femelle peut y avoir laissé **100 à 300 œufs**, et les premières larves naissent parfois au bout de deux jours.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et son aile en deux panneaux : elle envoie vers les placards de cuisine.' },
      },
      {
        nom: 'Le papillon sec dans le rail',
        texte: 'En tirant un tiroir, on fait rouler un petit corps léger. Il garde sa ligne de séparation entre clair et foncé. Ce n’est pas un déchet, c’est une indication : le meuble a servi de gîte, et il a pu en accueillir d’autres avant lui. Éclairez la glissière et le dessous du plan de travail. Des **fils**, des peaux ou une chenille **rosée** complètent la preuve.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, tombée dans un meuble : le tiroir se retire et le vide derrière s’inspecte.' },
      },
      {
        nom: 'La silhouette dorée : penderie',
        texte: 'Uniforme, brillante, à peine un centimètre, la **mite des vêtements** profite des jours entre les planches. À l’ouverture, elle court vers l’arrière du meuble. L’adulte ne consomme rien. Ses larves crème, nées de **40 à 50 œufs**, vont de la laine à la soie, des plumes au feutre, et reviennent se loger dans les fentes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dans une armoire, elle fuit vers les jonctions du bois.' },
      },
      {
        nom: 'Le trou dans la maille : la pile du dessous',
        texte: 'Le vêtement du haut est rarement le premier atteint. Démontez la pile, un pull après l’autre, sur un drap clair qui retiendra ce qui tombe. Celui du bas porte les **trous**, les crottes teintées, les étuis accrochés aux coutures. Les autres n’ont peut-être rien. Si l’on ne trouve ni étui ni fil, mais des enveloppes brunes et poilues, l’anthrène a pris la place.',
        photo: { ...PH_DEGATS, legende: '**Dégâts de mites** : dans une pile de lainages, on commence par examiner celui du dessous.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites résistent au grand ménage dans un logement ermontois',
    paras: [
      'Un nettoyage traite les **surfaces**, une mite occupe les **épaisseurs**. Voilà l’explication la plus courante. L’éponge glisse sur la tablette, la larve est dans le chant. La serpillière longe la plinthe, le cocon est dessous. On a travaillé une matinée, tout brille, et un papillon sort du trou de taquet quinze jours plus tard. Le ménage n’a pas échoué, il s’est arrêté à la porte du meuble.',
      'Le mobilier d’aujourd’hui multiplie ces épaisseurs : fonds rapportés, caissons doubles, socles, bandeaux lumineux. Il est aussi plus facile à ouvrir. Un tiroir se déclipse, une étagère se soulève. **Photographiez avant**, étiquetez les pièces, rangez les vis dans un bol. Et n’insistez pas sur ce qui résiste : le technicien a l’habitude, et un meuble cassé ne tue aucune larve.',
      'Le **bâti** compte aussi. Selon l’Insee, près de sept résidences principales sur dix ont été construites entre 1946 et 1990. Un appartement de cet âge a pu garder ses placards maçonnés, avec une tablette scellée et des angles bruts. On ne démonte pas du ciment. Là, l’aspiration minutieuse et la vapeur prennent le relais du tournevis.',
      'Reste ce que l’on remonte trop tôt. Un placard remis en service le soir même, avec les anciennes denrées, annule le bénéfice du traitement. Chaque paquet doit être ouvert, chaque lainage **lavé, congelé ou nettoyé à sec** avant de retrouver sa place. Début septembre, Ermont célèbre ses vendanges : on ne verse pas le jus neuf dans une cuve sale, dirait un vigneron. La règle vaut pour l’étagère.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Ermont (95120) : notre notice de montage à l’envers',
    etapes: [
      { t: 'Repérer le modèle', x: 'Photo de l’insecte et photo du meuble : nous savons à quoi nous attendre et quels outils prendre. Le prix est fixé à ce moment, **dès 120 € TTC** la pièce, ou sur devis pour un logement ou un local ([tarifs du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Ouvrir', x: 'Tiroirs, tablettes, taquets, plinthes amovibles, fond de penderie, dessous de lit. Le technicien ne démonte que ce qui se remonte, et avec votre accord. À chaque volume ouvert, la lampe cherche cocons, soies et denrées tombées.' },
      { t: 'Traiter le vide', x: 'Aspiration, puis **vapeur sèche** dans les joints. Un insecticide peut être déposé dans les interstices devenus accessibles, sans atteindre vivres, vêtements ni couchage. Les textiles fragiles suivent la filière du **froid**.' },
      { t: 'Remonter et surveiller', x: 'Les éléments reprennent leur place une fois secs. Un piège à phéromones s’installe dans le meuble, vous gardez une attestation. Nous garantissons le travail **un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ermont (95120) : cinq meubles, cinq cachettes types',
    cas: [
      { t: 'La colonne du four', x: 'Imaginons des papillons dans une cuisine équipée où toutes les denrées sont en bocaux. Derrière la colonne, il fait chaud et quelques pâtes sont tombées lors de l’installation. On dégage la plinthe, on aspire le socle, on traite l’arrière. Le bocal n’y était pour rien, et un traitement limité aux tablettes aurait échoué.' },
      { t: 'Le dressing à portes coulissantes', x: 'Cas type d’une chambre de résidence : trois manteaux abîmés, un rail plein de poussière. Les larves vivent dans la rainure autant que sur la laine. Portes ôtées de leur guide si possible, rainure aspirée, textiles envoyés au lavage ou au froid.' },
      { t: 'Le buffet récupéré', x: 'Un beau meuble de famille arrive, et des mites apparaissent dans le séjour. On le vide, on retire ses tiroirs, on retourne son fond de feutrine. Dans cette situation imaginée, c’est la feutrine qui nourrissait les larves. Elle se change, le bois reçoit son traitement, le buffet se garde.' },
      { t: 'Le canapé convertible', x: 'Entre l’assise et le mécanisme peuvent s’accumuler des miettes et des fibres. Selon la garniture, l’une ou l’autre mite peut s’y plaire. Nous ouvrons le couchage, aspirons la structure et passons la vapeur sur le tissu quand il l’accepte.' },
      { t: 'Le rayonnage d’une boutique du centre', x: 'Des crémaillères pleines de trous, un sac de noix percé, des larves dans le métal. Hors des heures d’ouverture, on vide travée par travée, on sépare le lot atteint, puis le traitement suit les perforations une à une. Le magasin rouvre avec une attestation dans son classeur.' },
    ],
  },
  quiPaie: {
    titre: 'Cuisine équipée infestée à Ermont : le bailleur, vous ou la copropriété ?',
    paras: [
      'Partons du meuble. S’il vous appartient, ou si les mites sont entrées avec vos achats et vos vêtements, la dépense vous incombe. La ville compte à peu près un ménage propriétaire sur deux (**49,6 %**, Insee) : la question revient donc régulièrement.',
      'S’il appartient au bailleur et qu’il était **déjà infesté**, c’est à lui d’agir. Une cuisine équipée fait partie du logement loué, et l’article 6 de la loi du 6 juillet 1989 demande un logement exempt de nuisibles. Service-public.fr place ce point parmi les critères de décence. Ouvrez les tiroirs pendant l’état des lieux, faites noter les cocons, joignez une photo.',
      'Si l’origine se trouve dans une gaine ou un local commun, prévenez le **syndic**. Il commande la désinsectisation des parties communes, dont le coût entre dans les charges récupérables. Notre attestation indique précisément le volume où se trouvait le foyer. Autres situations dans [notre article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement d’une cuisine infestée de mites à Ermont ?', a: 'Le premier prix est de **120 € TTC** pour une pièce. Démonter une plinthe ou sortir des tiroirs ne change pas la règle : le montant vous est donné avant notre venue, d’après vos photos ([prix mites](/tarifs/mites)).' },
    { q: 'Faut-il que je démonte mes meubles avant votre passage ?', a: 'Non. Retirez seulement ce qui se vide et se soulève sans effort. Laissez en place caissons, plinthes et rails : la position des cocons nous renseigne, et nous nous chargeons de l’ouverture.' },
    { q: 'Mon appartement près de la gare d’Ermont-Eaubonne est récent : pourquoi des mites ?', a: 'L’âge d’un immeuble ne protège de rien. Une denrée achetée, une écharpe déballée ou un papillon entré par la fenêtre suffisent. Personne n’a commis de faute, ni le constructeur ni vous. Dans une cuisine intégrée, l’insecte trouve même davantage de vides où se transformer.' },
    { q: 'J’achète mes fruits secs à la halle d’Ermont : dois-je m’en méfier ?', a: 'Pas plus que d’un autre lieu d’achat, et les commerçants de la halle n’y sont pour rien. Un fruit sec peut être porteur dès l’origine, sans signe visible. Versez-le dans un bocal en rentrant et regardez-le une fois par semaine au début.' },
    { q: 'Les noix ramassées dans un jardin peuvent-elles contenir des mites alimentaires ?', a: 'Elles comptent parmi les denrées que leurs larves consomment. Triez les coquilles fendues, gardez le reste dans un contenant fermé. Évitez le panier décoratif oublié sur un meuble jusqu’au printemps.' },
    { q: 'J’ai un placard maçonné, impossible à démonter : comment faites-vous ?', a: 'Nous changeons d’outil. L’embout fin suit les angles et la tablette scellée, la vapeur sèche pénètre le long du joint. Si des fissures restent occupées, un insecticide y est placé. Le ciment n’empêche pas le traitement.' },
    { q: 'Pouvez-vous venir après mon retour du travail ?', a: 'Oui, nos horaires couvrent la soirée et le week-end, au même prix. Dites-nous à quelle heure vous rentrez, et prévoyez une table libre pour poser le contenu du placard.' },
    { q: 'Le bailleur a posé la cuisine : puis-je en retirer la plinthe ?', a: 'Demandez-lui par écrit si elle est fixée ou clipsée. En sa présence ou avec son accord, nous l’ôtons et la remettons. Prenez une image avant : elle évitera une discussion à la sortie du logement.' },
    { q: 'Comment savoir quel placard ouvrir en premier ?', a: 'Celui au-dessus duquel les papillons se posent le soir, puis ses deux voisins. Pour les vêtements, le meuble le moins ouvert. Si vous hésitez entre les deux espèces, lisez [nos repères pour les départager](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Peut-on passer l’aspirateur dans les trous de taquets ?', a: 'Oui, c’est même un bon geste : ils sont assez larges pour un cocon. Retirez le taquet, utilisez un embout étroit, puis videz ou jetez le sac dehors. Cela complète notre traitement et ne dispense pas de trouver la denrée.' },
    { q: 'Boucher les trous d’étagères suffit-il à éloigner les mites ?', a: 'Non. Vous supprimez une cachette, il en reste d’autres. Commencez par ôter la nourriture infestée et les cocons, puis laissez passer le traitement. Obturer les perforations inutiles devient intéressant ensuite, dans un meuble assaini.' },
    { q: 'Que risque-t-on à manger des aliments touchés ?', a: 'La mite alimentaire n’est pas connue pour transmettre une maladie. Des céréales remplies de fils et de crottes se jettent quand même. Si vous vous sentez mal ou si vous êtes allergique, un médecin vous répondra mieux que nous.' },
    { q: 'Mon armoire est en cèdre massif : peut-elle être infestée ?', a: 'Oui. L’université du Kentucky juge ce bois rarement efficace. Traitez-la comme un meuble ordinaire : lainages lavés, fentes aspirées, tablettes contrôlées des deux côtés.' },
    { q: 'Un vaporisateur antimites du supermarché ferait-il l’affaire ?', a: 'Il atteint ce qui est devant lui, pas ce qui vit derrière le caisson. Et il n’a rien à faire sur une étagère alimentaire, un pull ou un matelas. Gardez cet argent pour des bocaux.' },
    { q: 'À quoi servent vos pièges si vous avez trouvé le foyer ?', a: 'À vérifier que nous n’en avons pas manqué un second. Leur phéromone attire les mâles de l’espèce visée. Une plaquette vide pendant plusieurs semaines est une bonne nouvelle, une plaquette remplie nous fait revenir.' },
    { q: 'Quels textiles puis-je laver, lesquels faut-il congeler ?', a: 'Lisez l’étiquette. Ce qui accepte un lavage chaud ou le sèche-linge y va. La soie, le cachemire et la fourrure attendent deux semaines au moins, entre −18 et −20 °C, dans un sac étanche.' },
    { q: 'Combien de temps le placard reste-t-il inutilisable ?', a: 'Cela dépend du traitement choisi. Après la vapeur, le temps de sécher. Après un produit dans les fentes, le délai que le technicien vous communique. Une caisse de dépannage avec les denrées en bocaux permet de cuisiner entre-temps.' },
    { q: 'Que faites-vous si les mites réapparaissent dans un autre meuble ?', a: 'Nous l’ouvrons à son tour. La garantie d’un an porte sur le problème de mites, pas sur une seule étagère. Signalez-nous l’endroit avec une photo, nous revenons si besoin.' },
    { q: 'Quelles communes voisines d’Ermont couvrez-vous pour les mites ?', a: 'Celles qui la bordent : [Eaubonne](/mites/eaubonne), [Franconville](/mites/franconville), [Sannois](/mites/sannois), [Saint-Gratien](/mites/saint-gratien) et [Saint-Leu-la-Forêt](/mites/saint-leu-la-foret). Pour une ville plus éloignée, passez par [la page du service mites](/services/mites).' },
    { q: 'Comment joindre un exterminateur de mites à Ermont ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp. Montrez-nous l’insecte, puis le meuble porte ouverte. Vous recevez un prix gratuitement et vous choisissez votre jour, semaine ou week-end.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Ermont', 'gares, halle du marché, Cernay, Gros Noyer, Club des Espérances'),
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
      titre: 'Se débarrasser des mites à Ermont (95120) : la notice en 7 lignes',
      points: [
        '**Identifier** : aile bicolore, cuisine ; insecte doré, penderie.',
        '**Vider** le meuble, puis l’ouvrir : tiroirs, taquets, plinthe.',
        '**Chercher** la denrée tombée ou le lainage du dessous.',
        '**Traiter** les vides par aspiration, vapeur sèche et, au besoin, insecticide.',
        '**Remonter** avec des bocaux et du linge propre, jamais avant.',
        '**Compter** 120 € TTC minimum pour une pièce, sur devis au-delà ([tarifs](/tarifs/mites)).',
        '**Appeler** en urgence tous les jours : prix inchangé le soir, garantie d’un an.',
      ],
    },
    barometre: 'Vous pouvez contrôler nos données, elles proviennent des références énumérées en fin de page. Notre guide [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) explique d’où elles viennent. Pour l’armoire, il y a [celui sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le tiroir ouvert révèle un insecte à carapace ? [Notre page d’identification](/identifier-nuisible) vous aidera à le nommer avant d’aller plus loin.',
    methodes: {
      titre: 'La caisse à outils contre les mites : quel traitement pour quel meuble ?',
      intro: 'Mélaminé, bois massif, métal, tissu : le support impose l’outil. Le technicien vous présente les options et leurs limites avant de commencer.',
      items: [
        { t: 'L’aspirateur à embout fin', x: 'Il entre dans les perforations, les rails et l’arrière des caissons. C’est lui qui enlève la nourriture résiduelle, donc la raison de rester. Son contenu part dans la poubelle extérieure.' },
        { t: 'Le générateur de vapeur sèche', x: 'Pour les joints, les socles, les assises de tissu et les tapis solides. La chaleur atteint des fentes où aucun chiffon ne passe. Un support qui la craint est traité autrement.' },
        { t: 'Le congélateur', x: 'Pour le pull, le chapeau de feutre, la peluche de laine. L’emballage doit être hermétique et le séjour long : deux semaines minimum entre −18 et −20 °C. Un meuble, lui, se traite sur place.' },
        { t: 'L’insecticide des interstices', x: 'Réservé aux cavités que l’on ne peut ni aspirer ni chauffer. L’application est limitée et confiée à un professionnel certifié, le meuble étant vidé au préalable.' },
        { t: 'Le piège de contrôle', x: 'Collé sur une paroi, il compte les mâles d’une espèce. On le remplace, on compare. L’élimination est acquise quand le compte retombe et reste à zéro.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Ermont : ce qu’elle sait ouvrir',
      items: [
        { t: 'Les volumes cachés', x: 'Socle, angle, fond de tiroir, sommier. Nous inspectons ce qu’un nettoyage courant laisse de côté.' },
        { t: 'Les prix', x: 'Ils sont ouverts eux aussi : vous connaissez le montant avant que la camionnette ne parte.' },
        { t: 'Le choix', x: 'Traitement sans insecticide quand le foyer est accessible, avec quand il ne l’est pas. On en parle ensemble.' },
        { t: 'Le remontage', x: 'Ce que nous retirons, nous le remettons. Vous retrouvez un meuble en état de servir.' },
        { t: 'L’agenda', x: 'Soirs, samedis, dimanches, pour ceux qui prennent le train tôt le matin. Un véhicule banalisé est possible.' },
        { t: 'Le compte rendu', x: 'Meuble concerné, espèce, méthode : un écrit utile face à un bailleur, un syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant l’intervention à Ermont : préparer le chantier sans l’abîmer',
      faire: [
        'Prendre une photo de chaque **tiroir ouvert**, avec son contenu.',
        'Poser les denrées sur une **table claire** et les ouvrir une à une.',
        'Ensacher ce qui contient de la **soie** et le jeter dehors.',
        'Dégager un **passage** devant le meuble.',
        'Retrouver la **notice** ou les clés de la cuisine équipée, si vous les avez.',
      ],
      eviter: [
        'Forcer une **plinthe** ou un panneau collé.',
        'Injecter une **mousse** ou une bombe derrière les caissons.',
        'Remplir de nouveau le **placard vidé** le soir même.',
        'Mettre un meuble infesté sur le **trottoir** sans l’avoir signalé comme tel.',
        'Laver les tablettes et **oublier leur dessous**.',
      ],
      note: 'Derrière la plinthe, des peaux brunes hérissées de poils et aucun fil ? Direction [l’article consacré à l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Ermont, trois éléments composent le prix d’un traitement contre les mites : combien de meubles à ouvrir, dans combien de pièces, et pour protéger quels textiles ou quelles denrées. Deux photos permettent de répondre : l’une de l’insecte, l’autre du meuble porte ouverte. Si l’ouverture du meuble révèle un foyer plus étendu que prévu, le technicien s’arrête et vous en parle avant de continuer.',
    garantie: {
      titre: 'Un an de garantie : le service après-vente de votre traitement des mites à Ermont',
      paras: [
        'Au début, laissez les tiroirs coulisser et observez. Un papillon peut encore se libérer d’un cocon placé dans une cavité que rien ne laissait deviner. S’il est seul, le piège le confirmera la semaine suivante en restant presque vide.',
        'Des **captures répétées**, une larve sur le mur ou une toile dans un bocal neuf demandent un nouvel examen. Vous nous prévenez, nous rouvrons le meuble concerné et ses voisins, et nous traitons une nouvelle fois si besoin. La garantie vaut **une année** à compter de l’intervention. Gardez donc nos notes près de la notice de la cuisine : elles indiquent quels volumes ont été ouverts et lesquels sont restés fermés.',
      ],
    },
    pros: {
      titre: 'Professionnels ermontois : rayonnages, cuisines et réserves à démonter',
      intro: 'Le commerce de proximité est dense à Ermont, et une réserve de quelques mètres carrés contient des centaines de perforations. Nous intervenons rideau baissé ([contact professionnel](/professionnels)).',
      items: [
        { t: 'Commerces alimentaires', x: 'Bacs, gondoles, crémaillères : chaque élément se retire et s’aspire. Les lots sains reviennent en place, les autres sont isolés avec vous.' },
        { t: 'Restaurants et traiteurs', x: 'Dessous de plan, tiroirs à épices, chariots. Le règlement (CE) n° 852/2004 impose de prévenir la présence de nuisibles ; notre attestation s’ajoute à vos documents.' },
        { t: 'Salles de spectacle et écoles d’art', x: 'Costumes, tapis de sol, rideaux de scène, feutres de piano : des matières que les larves de mites peuvent consommer. Une inspection des réserves se prévoit entre deux saisons, le traitement aussi.' },
        { t: 'Bureaux et agences', x: 'Une kitchenette partagée et un vestiaire suffisent. Nous passons quand les postes sont vides, le soir ou le samedi, sur devis, sans enseigne sur le véhicule si vous préférez.' },
      ],
    },
    prevention: {
      titre: 'Prévention des mites à Ermont : des rangements faciles à rouvrir',
      items: [
        { t: 'Des bocaux visibles', x: 'Un contenant transparent à joint s’inspecte sans l’ouvrir. Alignez-les sur une seule rangée.' },
        { t: 'Un meuble à moitié plein', x: 'On voit le fond, on attrape tout, rien ne tombe derrière. Un placard bondé cache ses propres problèmes.' },
        { t: 'Le tiroir sorti deux fois l’an', x: 'L’aspirateur passe dans le vide arrière. Cinq minutes par meuble, au printemps et à l’automne.' },
        { t: 'Les lainages lavés, puis enfermés', x: 'Propres et secs, sous housse étanche, même au fond d’un lit coffre.' },
        { t: 'Les meubles d’occasion ouverts dehors', x: 'Feutrine, fond, dessous de tiroirs : dix minutes d’examen avant de leur faire franchir la porte.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Ermont (95120) : sept jours sur sept',
      paras: [
        'Cuisine à livrer, locataire qui entre lundi, larves découvertes au-dessus de la table à langer : quand le calendrier décide, une **urgence** se règle au téléphone puis sur place. Nous travaillons le soir, le week-end et les jours fériés, sans majoration.',
        'Le numéro est le **07 68 07 72 19**, joignable aussi sur WhatsApp. Un **exterminateur de mites** vous dit quoi vider, quoi laisser fixé, et prépare les outils qui conviennent à vos meubles.',
      ],
    },
    mairieNote: 'La **mairie** d’Ermont ne prend pas en charge les mites d’une cuisine ou d’une armoire. Adressez-vous au **propriétaire** ou au **syndic** selon l’origine. Le service d’hygiène est à prévenir quand un logement insalubre ou un local abandonné alimente tout un immeuble.',
  },
}

export default fiche
